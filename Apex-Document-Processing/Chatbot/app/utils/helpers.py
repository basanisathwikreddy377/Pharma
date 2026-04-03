import uuid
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
