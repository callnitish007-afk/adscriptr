"""
config.py - Central configuration for Cookd YouTube auto-reply bot.

Edit this file to:
  - Add / remove video IDs to monitor
  - Adjust keyword → reply mappings
  - Change the polling interval
"""

# ---------------------------------------------------------------------------
# Videos to monitor
# Add as many Cookd video IDs as needed. Format: "dQw4w9WgXcQ" (the part
# after "watch?v=" in a YouTube URL).
# ---------------------------------------------------------------------------
VIDEO_IDS: list[str] = [
    # Replace these with real Cookd video IDs before running.
    # Example: "dQw4w9WgXcQ",
]

# ---------------------------------------------------------------------------
# Keyword → reply mapping
# Keys are matched case-insensitively against the full comment text.
# If a comment contains multiple matching keywords, only the FIRST match
# (in dictionary order) triggers a reply.
# ---------------------------------------------------------------------------
KEYWORD_RULES: dict[str, str] = {
    "RECIPE": "Full recipe is in the description! Let us know how it turns out 👨‍🍳",
    "LINK":   "Here you go 👉 cookd.in",
    "BUY":    "You can order here 👉 cookd.in/shop 🛒",
    "PRICE":  "Check out our pricing here 👉 cookd.in/shop",
    "COLLAB": "DM us on Instagram @cookd.in 📩",
}

# ---------------------------------------------------------------------------
# Polling interval (seconds)  ·  Default = 15 minutes
# ---------------------------------------------------------------------------
POLL_INTERVAL_SECONDS: int = 15 * 60  # 900 seconds

# ---------------------------------------------------------------------------
# How many comments to fetch per API call (max allowed by YouTube = 100)
# ---------------------------------------------------------------------------
MAX_RESULTS_PER_PAGE: int = 100
