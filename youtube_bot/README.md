# Cookd YouTube Comment Auto-Reply Bot

Automatically scans Cookd's YouTube videos for comments containing specific keywords and replies with pre-configured responses. No paid APIs are used — only the free YouTube Data API v3.

---

## How It Works

1. Every 15 minutes the bot fetches all top-level comments across every configured video.
2. Each comment's text is checked (case-insensitively) against the keyword rules in `config.py`.
3. If a match is found **and** the comment hasn't been replied to before, the bot posts the mapped reply.
4. Every processed comment is marked as "seen" in a local SQLite database (`bot_state.db`) so it is never processed again.

---

## Prerequisites

- Python 3.10 or later
- A Google account that **owns or manages** the Cookd YouTube channel
- A Google Cloud project with the YouTube Data API v3 enabled

---

## Step-by-Step Setup

### 1 — Clone the repository

```bash
git clone <repo-url>
cd adscriptr
```

### 2 — Create and activate a Python virtual environment

```bash
python -m venv venv

# macOS / Linux
source venv/bin/activate

# Windows
venv\Scripts\activate
```

### 3 — Install dependencies

```bash
pip install -r youtube_bot/requirements.txt
```

### 4 — Enable the YouTube Data API v3 in Google Cloud

1. Go to [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project (or select an existing one).
3. Navigate to **APIs & Services → Library**.
4. Search for **YouTube Data API v3** and click **Enable**.

### 5 — Create OAuth 2.0 credentials

1. In Google Cloud Console go to **APIs & Services → Credentials**.
2. Click **Create Credentials → OAuth client ID**.
3. If prompted, configure the **OAuth consent screen** first:
   - User type: **External** (or Internal if using Google Workspace)
   - Add your Google account as a **test user**
4. Application type: **Desktop app**
5. Name it anything (e.g. `Cookd Bot`).
6. Click **Create**, then **Download JSON**.
7. Rename the downloaded file to **`credentials.json`** and place it in the **project root** (`adscriptr/credentials.json`).

> **Important:** `credentials.json` contains a client secret. Add it to `.gitignore` and never commit it.

### 6 — Add video IDs to config.py

Open `youtube_bot/config.py` and fill in the `VIDEO_IDS` list with the YouTube video IDs you want to monitor:

```python
VIDEO_IDS: list[str] = [
    "aBcDeFgHiJk",   # replace with real Cookd video IDs
    "lMnOpQrStUv",
]
```

A video ID is the `v=` part of a YouTube URL:
`https://www.youtube.com/watch?v=aBcDeFgHiJk` → `aBcDeFgHiJk`

### 7 — (Optional) Customise keyword rules

Edit the `KEYWORD_RULES` dict in `youtube_bot/config.py`:

```python
KEYWORD_RULES: dict[str, str] = {
    "RECIPE": "Full recipe is in the description! Let us know how it turns out 👨‍🍳",
    "LINK":   "Here you go 👉 cookd.in",
    "BUY":    "You can order here 👉 cookd.in/shop 🛒",
    "PRICE":  "Check out our pricing here 👉 cookd.in/shop",
    "COLLAB": "DM us on Instagram @cookd.in 📩",
}
```

Keys are matched **case-insensitively** against the full comment text.

### 8 — Run the bot

```bash
python youtube_bot/bot.py
```

**First run only:** a browser window will open asking you to sign in with the Google account that manages the Cookd channel. After granting access a `token.pickle` file is saved to the project root — subsequent runs skip the browser step.

---

## Project Structure

```
adscriptr/
├── credentials.json        ← OAuth client secret (you create this, not committed)
├── token.pickle            ← Saved OAuth token (auto-generated, not committed)
├── bot_state.db            ← SQLite database (auto-generated)
└── youtube_bot/
    ├── bot.py              ← Main polling loop
    ├── auth.py             ← OAuth authentication logic
    ├── db.py               ← SQLite helper functions
    ├── config.py           ← Keyword rules, video IDs, poll interval
    ├── requirements.txt    ← Python dependencies
    └── README.md           ← This file
```

---

## Console Output

```
============================================================
[bot] Poll cycle started at 2024-03-15 10:00:00
============================================================

  Scanning video: aBcDeFgHiJk
  [match] "hungry_user" said: 'Can you share the RECIPE please?'
          Keyword: 'RECIPE' → posting reply...
  [replied] ✓ Reply posted to comment UgxABC123
  [skip] No keyword match — author: 'another_user', id: UgxDEF456
  Done with aBcDeFgHiJk: 2 new, 1 replied, 1 skipped.

[bot] Cycle complete. DB totals — seen: 42, replied: 7

[bot] Sleeping 15 minute(s) until next poll...
```

---

## Keeping Secrets Out of Git

Add the following to your `.gitignore`:

```
credentials.json
token.pickle
bot_state.db
```

---

## YouTube API Quota

The free YouTube Data API v3 quota is **10,000 units per day**.

| Operation | Cost |
|---|---|
| `commentThreads.list` (per page) | 1 unit |
| `comments.insert` (per reply) | 50 units |

With 15-minute polling across a small number of videos the bot stays well within the free quota. If you need to monitor many videos or post many replies, consider increasing the `POLL_INTERVAL_SECONDS` in `config.py`.

---

## Running as a Background Service (Linux)

Create a systemd service file at `/etc/systemd/system/cookd-bot.service`:

```ini
[Unit]
Description=Cookd YouTube Auto-Reply Bot
After=network.target

[Service]
User=<your-username>
WorkingDirectory=/path/to/adscriptr
ExecStart=/path/to/adscriptr/venv/bin/python youtube_bot/bot.py
Restart=on-failure
RestartSec=30

[Install]
WantedBy=multi-user.target
```

Then enable and start it:

```bash
sudo systemctl daemon-reload
sudo systemctl enable cookd-bot
sudo systemctl start cookd-bot
sudo journalctl -u cookd-bot -f   # tail logs
```
