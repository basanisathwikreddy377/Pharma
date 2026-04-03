from fastapi import APIRouter, HTTPException, status

from app.schemas.auth import LoginRequest, LoginResponse
from app.schemas.base import ErrorResponse
from app.services.auth_service import AuthService
from app.core.logging import get_logger


router = APIRouter(prefix="/auth", tags=["Authentication"])
logger = get_logger("auth_endpoint")


@router.post(
    "/login",
    response_model=LoginResponse,
    responses={
        401: {"model": ErrorResponse, "description": "Invalid credentials"},
        422: {"model": ErrorResponse, "description": "Validation error"},
    },
    summary="User Login",
    description="Authenticate user with email and password, returns JWT token",
)
async def login(login_data: LoginRequest) -> LoginResponse:
    """
    Authenticate a user and return an access token.

    - **email**: User's email address
    - **password**: User's password
    """
    logger.info(f"Login attempt for: {login_data.email}")

    result = AuthService.login(login_data)

    if not result:
        logger.warning(f"Login failed for: {login_data.email}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    logger.info(f"Login successful for: {login_data.email}")
    return result


@router.get(
    "/health",
    summary="Health Check",
    description="Check if the auth service is running",
)
async def health_check() -> dict:
    """Health check endpoint for auth service."""
    return {"status": "healthy", "service": "auth"}
