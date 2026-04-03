from typing import Any, Optional
from pydantic import BaseModel


class BaseResponse(BaseModel):
    """Base response schema."""

    success: bool = True
    message: str = "Operation successful"
    data: Optional[Any] = None


class ErrorResponse(BaseModel):
    """Error response schema."""

    success: bool = False
    message: str
    detail: Optional[str] = None
    error_code: Optional[str] = None
