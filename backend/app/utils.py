"""
UTILITY FUNCTIONS
=================
Helper functions used across the app: rate limiting, getting client IP, etc.
"""

from collections import defaultdict
from datetime import datetime, timedelta
from typing import Optional

# Simple in-memory rate limit: track IP -> list of request timestamps
# In production you'd use Redis or similar
_rate_limit_store: dict[str, list[datetime]] = defaultdict(list)

# How many votes/comments per IP in the time window (to reduce spam)
RATE_LIMIT_REQUESTS = 30
RATE_LIMIT_WINDOW_SECONDS = 60


def get_client_ip(request) -> Optional[str]:
    """
    Get the client's IP address from the request.
    Checks X-Forwarded-For first (if behind a proxy), then request.client.host.
    """
    forwarded = request.headers.get("X-Forwarded-For")
    if forwarded:
        return forwarded.split(",")[0].strip()
    return request.client.host if request.client else None


def check_rate_limit(ip: Optional[str]) -> bool:
    """
    Return True if this IP is allowed to make a request, False if rate limited.
    We keep the last N seconds of timestamps per IP and block if too many requests.
    """
    if not ip:
        return True  # Can't rate limit if we don't know IP
    now = datetime.utcnow()
    cutoff = now - timedelta(seconds=RATE_LIMIT_WINDOW_SECONDS)
    # Remove old timestamps
    _rate_limit_store[ip] = [t for t in _rate_limit_store[ip] if t > cutoff]
    if len(_rate_limit_store[ip]) >= RATE_LIMIT_REQUESTS:
        return False
    _rate_limit_store[ip].append(now)
    return True
