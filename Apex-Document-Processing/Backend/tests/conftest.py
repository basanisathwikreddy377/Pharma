import pytest
from fastapi.testclient import TestClient

from main import app


@pytest.fixture
def client():
    """Create a test client for the FastAPI application."""
    with TestClient(app) as test_client:
        yield test_client


@pytest.fixture
def demo_user_credentials():
    """Return demo user credentials."""
    return {
        "email": "demo@example.com",
        "password": "password123",
    }
