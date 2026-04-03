from typing import Optional
from pydantic import BaseModel, EmailStr


class User(BaseModel):
    """User model (in-memory for now, can be replaced with ORM model)."""

    id: int
    email: EmailStr
    hashed_password: str
    is_active: bool = True

    class Config:
        from_attributes = True


# In-memory user storage (replace with database in production)
fake_users_db: dict[str, User] = {}


def get_user_by_email(email: str) -> Optional[User]:
    """Get user by email from the fake database."""
    return fake_users_db.get(email)


def create_user(user_id: int, email: str, hashed_password: str) -> User:
    """Create a new user in the fake database."""
    user = User(
        id=user_id,
        email=email,
        hashed_password=hashed_password,
        is_active=True,
    )
    fake_users_db[email] = user
    return user
