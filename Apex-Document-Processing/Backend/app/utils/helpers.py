import uuid
import re
from datetime import datetime
from typing import Optional


def generate_unique_id() -> str:
    """Generate a unique identifier."""
    return str(uuid.uuid4())


def format_datetime(dt: Optional[datetime] = None, fmt: str = "%Y-%m-%d %H:%M:%S") -> str:
    """
    Format a datetime object to string.

    Args:
        dt: Datetime object (defaults to current time)
        fmt: Format string

    Returns:
        Formatted datetime string
    """
    if dt is None:
        dt = datetime.utcnow()
    return dt.strftime(fmt)


def sanitize_string(text: str, max_length: int = 255) -> str:
    """
    Sanitize a string by removing potentially dangerous characters.

    Args:
        text: Input string
        max_length: Maximum length of output string

    Returns:
        Sanitized string
    """
    # Remove any null bytes
    text = text.replace("\x00", "")
    # Remove control characters except newlines and tabs
    text = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]", "", text)
    # Truncate to max length
    return text[:max_length]


def is_valid_email(email: str) -> bool:
    """
    Basic email validation.

    Args:
        email: Email string to validate

    Returns:
        True if valid email format
    """
    pattern = r"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
    return bool(re.match(pattern, email))
