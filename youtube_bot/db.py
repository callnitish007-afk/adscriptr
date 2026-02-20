"""
db.py - SQLite persistence layer for Cookd auto-reply bot.

Tracks two things:
  - seen_comments   : every comment ID we have ever processed (prevents re-scanning)
  - replied_comments: comment IDs we have already replied to (prevents double-replies)
"""

import os
import sqlite3

_HERE = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.dirname(_HERE)

DB_PATH = os.path.join(_ROOT, "bot_state.db")


def _connect() -> sqlite3.Connection:
    """Return a connection to the SQLite database."""
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db() -> None:
    """Create tables if they don't already exist."""
    with _connect() as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS seen_comments (
                comment_id TEXT PRIMARY KEY,
                video_id   TEXT NOT NULL,
                seen_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS replied_comments (
                comment_id TEXT PRIMARY KEY,
                video_id   TEXT NOT NULL,
                keyword    TEXT NOT NULL,
                replied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """
        )
        conn.commit()
    print(f"[db] Database initialised at {DB_PATH}")


# ---------------------------------------------------------------------------
# Seen-comment helpers
# ---------------------------------------------------------------------------

def is_seen(comment_id: str) -> bool:
    """Return True if we have already processed this comment ID."""
    with _connect() as conn:
        row = conn.execute(
            "SELECT 1 FROM seen_comments WHERE comment_id = ?",
            (comment_id,),
        ).fetchone()
    return row is not None


def mark_seen(comment_id: str, video_id: str) -> None:
    """Record a comment as seen (idempotent via INSERT OR IGNORE)."""
    with _connect() as conn:
        conn.execute(
            "INSERT OR IGNORE INTO seen_comments (comment_id, video_id) VALUES (?, ?)",
            (comment_id, video_id),
        )
        conn.commit()


# ---------------------------------------------------------------------------
# Replied-comment helpers
# ---------------------------------------------------------------------------

def has_replied(comment_id: str) -> bool:
    """Return True if we have already posted a reply to this comment."""
    with _connect() as conn:
        row = conn.execute(
            "SELECT 1 FROM replied_comments WHERE comment_id = ?",
            (comment_id,),
        ).fetchone()
    return row is not None


def mark_replied(comment_id: str, video_id: str, keyword: str) -> None:
    """Record that we replied to a comment (idempotent via INSERT OR IGNORE)."""
    with _connect() as conn:
        conn.execute(
            """
            INSERT OR IGNORE INTO replied_comments (comment_id, video_id, keyword)
            VALUES (?, ?, ?)
            """,
            (comment_id, video_id, keyword),
        )
        conn.commit()


# ---------------------------------------------------------------------------
# Stats (optional helper for debugging)
# ---------------------------------------------------------------------------

def stats() -> dict:
    """Return a dict with counts for monitoring / logging."""
    with _connect() as conn:
        seen_count = conn.execute("SELECT COUNT(*) FROM seen_comments").fetchone()[0]
        replied_count = conn.execute("SELECT COUNT(*) FROM replied_comments").fetchone()[0]
    return {"seen": seen_count, "replied": replied_count}
