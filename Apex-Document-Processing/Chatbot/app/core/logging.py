import logging
import sys
from typing import Optional

from app.core.config import settings


def setup_logging(log_level: Optional[str] = None) -> logging.Logger:
    """
    Configure and return the application logger.

    Args:
        log_level: Optional log level override

    Returns:
        Configured logger instance
    """
    level = log_level or settings.LOG_LEVEL

    # Create logger
    logger = logging.getLogger("chatbot")
    logger.setLevel(getattr(logging, level.upper()))

    # Clear existing handlers
    logger.handlers.clear()

    # Console handler
    console_handler = logging.StreamHandler(sys.stdout)
    console_handler.setLevel(getattr(logging, level.upper()))

    # Formatter
    formatter = logging.Formatter(settings.LOG_FORMAT)
    console_handler.setFormatter(formatter)

    # Add handler
    logger.addHandler(console_handler)

    return logger


def get_logger(name: str = "chatbot") -> logging.Logger:
    """
    Get a logger instance.

    Args:
        name: Logger name (will be prefixed with 'chatbot.')

    Returns:
        Logger instance
    """
    if name == "chatbot":
        return logging.getLogger("chatbot")
    return logging.getLogger(f"chatbot.{name}")


# Initialize the main logger
logger = setup_logging()
