"""
auth.py - YouTube OAuth 2.0 authentication for Cookd auto-reply bot.

On first run this opens a browser for consent and saves a token file.
Subsequent runs reuse the saved token (auto-refreshing when expired).
"""

import os
import pickle

from google_auth_oauthlib.flow import InstalledAppFlow
from google.auth.transport.requests import Request
from googleapiclient.discovery import build

# Scopes required: read comments + post replies
SCOPES = [
    "https://www.googleapis.com/auth/youtube.force-ssl",
]

# Paths are resolved relative to the project root (one level up from this file)
_HERE = os.path.dirname(os.path.abspath(__file__))
_ROOT = os.path.dirname(_HERE)

CREDENTIALS_FILE = os.path.join(_ROOT, "credentials.json")
TOKEN_FILE = os.path.join(_ROOT, "token.pickle")


def get_authenticated_service():
    """
    Return an authenticated YouTube API service object.

    Flow:
    1. Load saved token from token.pickle if it exists.
    2. Refresh the token if it has expired.
    3. If no valid token exists, run the OAuth consent flow (opens browser).
    4. Persist the (possibly refreshed / new) token to token.pickle.
    """
    creds = None

    if os.path.exists(TOKEN_FILE):
        with open(TOKEN_FILE, "rb") as fh:
            creds = pickle.load(fh)

    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            print("[auth] Refreshing expired access token...")
            creds.refresh(Request())
        else:
            if not os.path.exists(CREDENTIALS_FILE):
                raise FileNotFoundError(
                    f"credentials.json not found at {CREDENTIALS_FILE}. "
                    "Download it from Google Cloud Console and place it in the project root."
                )
            print("[auth] Starting OAuth consent flow (browser will open)...")
            flow = InstalledAppFlow.from_client_secrets_file(CREDENTIALS_FILE, SCOPES)
            creds = flow.run_local_server(port=0)

        with open(TOKEN_FILE, "wb") as fh:
            pickle.dump(creds, fh)
        print("[auth] Token saved to token.pickle")

    service = build("youtube", "v3", credentials=creds)
    print("[auth] YouTube API service ready.")
    return service
