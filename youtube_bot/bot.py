"""
bot.py - Main entry point for the Cookd YouTube comment auto-reply bot.

Run with:
    python youtube_bot/bot.py

The bot will:
  1. Authenticate with YouTube via OAuth 2.0 (browser prompt on first run).
  2. Poll every VIDEO_ID in config.py every POLL_INTERVAL_SECONDS seconds.
  3. For each new comment, check if the text contains any configured keyword.
  4. If a keyword matches and we haven't replied yet, post the mapped reply.
  5. Mark every processed comment as "seen" in SQLite regardless of match.
"""

import time
import datetime

from googleapiclient.errors import HttpError

from auth import get_authenticated_service
from config import VIDEO_IDS, KEYWORD_RULES, POLL_INTERVAL_SECONDS, MAX_RESULTS_PER_PAGE
from db import init_db, is_seen, mark_seen, has_replied, mark_replied, stats


# ---------------------------------------------------------------------------
# Keyword matching
# ---------------------------------------------------------------------------

def find_matching_keyword(comment_text: str) -> tuple[str, str] | None:
    """
    Scan comment_text for the first keyword in KEYWORD_RULES (case-insensitive).

    Returns (keyword, reply_text) or None if no keyword matched.
    """
    upper_text = comment_text.upper()
    for keyword, reply in KEYWORD_RULES.items():
        if keyword.upper() in upper_text:
            return keyword, reply
    return None


# ---------------------------------------------------------------------------
# YouTube API helpers
# ---------------------------------------------------------------------------

def fetch_top_level_comments(service, video_id: str) -> list[dict]:
    """
    Fetch all top-level comment threads for *video_id*, paging through results.

    Returns a flat list of commentThread resource dicts.
    """
    threads = []
    page_token = None

    while True:
        try:
            request_kwargs = dict(
                part="snippet",
                videoId=video_id,
                maxResults=MAX_RESULTS_PER_PAGE,
                textFormat="plainText",
                order="time",
            )
            if page_token:
                request_kwargs["pageToken"] = page_token

            response = service.commentThreads().list(**request_kwargs).execute()
        except HttpError as exc:
            # Comments disabled or video not found — skip silently
            print(f"  [warn] Could not fetch comments for {video_id}: {exc.reason}")
            break

        threads.extend(response.get("items", []))

        page_token = response.get("nextPageToken")
        if not page_token:
            break

    return threads


def post_reply(service, parent_id: str, reply_text: str) -> bool:
    """
    Post *reply_text* as a reply to the comment with id *parent_id*.

    Returns True on success, False on failure (so the caller can skip gracefully).
    """
    try:
        service.comments().insert(
            part="snippet",
            body={
                "snippet": {
                    "parentId": parent_id,
                    "textOriginal": reply_text,
                }
            },
        ).execute()
        return True
    except HttpError as exc:
        print(f"  [error] Failed to post reply to {parent_id}: {exc.reason}")
        return False


# ---------------------------------------------------------------------------
# Core polling logic
# ---------------------------------------------------------------------------

def process_video(service, video_id: str) -> None:
    """Fetch and process all top-level comments for a single video."""
    print(f"\n  Scanning video: {video_id}")
    threads = fetch_top_level_comments(service, video_id)

    new_count = 0
    replied_count = 0
    skipped_count = 0

    for thread in threads:
        snippet = thread["snippet"]["topLevelComment"]["snippet"]
        comment_id = thread["snippet"]["topLevelComment"]["id"]
        comment_text = snippet.get("textDisplay", "")
        author = snippet.get("authorDisplayName", "unknown")

        # Skip comments we have already processed
        if is_seen(comment_id):
            continue

        new_count += 1
        match = find_matching_keyword(comment_text)

        if match:
            keyword, reply_text = match

            # Guard against double-replies (e.g. if DB was reset but comment already replied)
            if has_replied(comment_id):
                print(f"  [skip] Already replied to comment {comment_id} — skipping.")
                mark_seen(comment_id, video_id)
                continue

            print(f'  [match] "{author}" said: {comment_text[:80]!r}')
            print(f'          Keyword: {keyword!r} → posting reply...')

            success = post_reply(service, comment_id, reply_text)
            if success:
                mark_replied(comment_id, video_id, keyword)
                print(f'  [replied] ✓ Reply posted to comment {comment_id}')
                replied_count += 1
            else:
                # Don't mark as seen so we retry next poll
                print(f'  [retry] Reply failed — comment {comment_id} will be retried next poll.')
                continue
        else:
            skipped_count += 1
            print(f'  [skip] No keyword match — author: {author!r}, id: {comment_id}')

        mark_seen(comment_id, video_id)

    print(
        f"  Done with {video_id}: "
        f"{new_count} new, {replied_count} replied, {skipped_count} skipped."
    )


def run_poll_cycle(service) -> None:
    """Run one full poll cycle across all configured video IDs."""
    timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    print(f"\n{'='*60}")
    print(f"[bot] Poll cycle started at {timestamp}")
    print(f"{'='*60}")

    if not VIDEO_IDS:
        print("[bot] WARNING: VIDEO_IDS in config.py is empty. Add video IDs to monitor.")
        return

    for video_id in VIDEO_IDS:
        try:
            process_video(service, video_id)
        except Exception as exc:
            # Catch-all so one broken video never crashes the whole cycle
            print(f"  [error] Unhandled error processing {video_id}: {exc}")

    db_stats = stats()
    print(
        f"\n[bot] Cycle complete. "
        f"DB totals — seen: {db_stats['seen']}, replied: {db_stats['replied']}"
    )


# ---------------------------------------------------------------------------
# Entry point
# ---------------------------------------------------------------------------

def main() -> None:
    print("=" * 60)
    print("  Cookd YouTube Comment Auto-Reply Bot")
    print("=" * 60)

    # Initialise database tables
    init_db()

    # Authenticate once — token is reused / refreshed automatically
    service = get_authenticated_service()

    print(f"\n[bot] Polling {len(VIDEO_IDS)} video(s) every {POLL_INTERVAL_SECONDS // 60} minute(s).")
    print("[bot] Press Ctrl+C to stop.\n")

    while True:
        try:
            run_poll_cycle(service)
        except KeyboardInterrupt:
            print("\n[bot] Stopped by user.")
            break
        except Exception as exc:
            print(f"[bot] Unexpected error in poll cycle: {exc}")
            print("[bot] Continuing after 60-second back-off...")
            time.sleep(60)
            continue

        print(f"\n[bot] Sleeping {POLL_INTERVAL_SECONDS // 60} minute(s) until next poll...")
        try:
            time.sleep(POLL_INTERVAL_SECONDS)
        except KeyboardInterrupt:
            print("\n[bot] Stopped by user during sleep.")
            break


if __name__ == "__main__":
    main()
