from typing import Optional
from datetime import timedelta

from app.core.security import verify_password, get_password_hash, create_access_token
from app.core.config import settings
from app.core.logging import get_logger
from app.models.user import User, get_user_by_email, create_user, fake_users_db
from app.schemas.auth import LoginRequest, LoginResponse, UserResponse


logger = get_logger("auth_service")


class AuthService:
    """Authentication service handling login and user operations."""

    @staticmethod
    def authenticate_user(email: str, password: str) -> Optional[User]:
        """
        Authenticate a user by email and password.

        Args:
            email: User email
            password: Plain text password

        Returns:
            User if authentication successful, None otherwise
        """
        user = get_user_by_email(email)
        if not user:
            logger.warning(f"Authentication failed: User not found - {email}")
            return None
        if not verify_password(password, user.hashed_password):
            logger.warning(f"Authentication failed: Invalid password - {email}")
            return None
        logger.info(f"User authenticated successfully: {email}")
        return user

    @staticmethod
    def login(login_data: LoginRequest) -> Optional[LoginResponse]:
        """
        Process user login.

        Args:
            login_data: Login request data

        Returns:
            LoginResponse if successful, None otherwise
        """
        user = AuthService.authenticate_user(login_data.email, login_data.password)
        if not user:
            return None

        access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
        access_token = create_access_token(
            data={"sub": user.email},
            expires_delta=access_token_expires,
        )

        return LoginResponse(
            access_token=access_token,
            user=UserResponse(
                id=user.id,
                email=user.email,
                is_active=user.is_active,
            ),
        )

    @staticmethod
    def register_user(email: str, password: str) -> User:
        """
        Register a new user.

        Args:
            email: User email
            password: Plain text password

        Returns:
            Created user
        """
        hashed_password = get_password_hash(password)
        user_id = len(fake_users_db) + 1
        user = create_user(user_id, email, hashed_password)
        logger.info(f"New user registered: {email}")
        return user

    @staticmethod
    def seed_demo_user() -> None:
        """Create a demo user for testing."""
        demo_email = "demo@example.com"
        if not get_user_by_email(demo_email):
            AuthService.register_user(demo_email, "password123")
            logger.info("Demo user created: demo@example.com / password123")
