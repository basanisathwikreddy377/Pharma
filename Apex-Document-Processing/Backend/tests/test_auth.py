import pytest
from fastapi.testclient import TestClient


def test_login_success(client: TestClient, demo_user_credentials: dict):
    """Test successful login."""
    response = client.post("/api/v1/auth/login", json=demo_user_credentials)
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert data["user"]["email"] == demo_user_credentials["email"]


def test_login_invalid_password(client: TestClient, demo_user_credentials: dict):
    """Test login with invalid password."""
    credentials = demo_user_credentials.copy()
    credentials["password"] = "wrongpassword"
    response = client.post("/api/v1/auth/login", json=credentials)
    assert response.status_code == 401
    assert "Invalid email or password" in response.json()["detail"]


def test_login_invalid_email(client: TestClient):
    """Test login with non-existent email."""
    response = client.post(
        "/api/v1/auth/login",
        json={"email": "nonexistent@example.com", "password": "password123"},
    )
    assert response.status_code == 401


def test_login_invalid_email_format(client: TestClient):
    """Test login with invalid email format."""
    response = client.post(
        "/api/v1/auth/login",
        json={"email": "invalid-email", "password": "password123"},
    )
    assert response.status_code == 422


def test_health_check(client: TestClient):
    """Test health check endpoint."""
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_root_endpoint(client: TestClient):
    """Test root endpoint."""
    response = client.get("/")
    assert response.status_code == 200
    assert "Welcome" in response.json()["message"]


def test_auth_health_check(client: TestClient):
    """Test auth service health check."""
    response = client.get("/api/v1/auth/health")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"
