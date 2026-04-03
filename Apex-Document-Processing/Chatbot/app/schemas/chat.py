from typing import List, Optional
from enum import Enum
from pydantic import BaseModel, Field


class MessageRole(str, Enum):
    """Chat message roles."""

    USER = "user"
    ASSISTANT = "assistant"
    SYSTEM = "system"


class ChatMessage(BaseModel):
    """Single chat message."""

    role: MessageRole
    content: str


class SourceDocument(BaseModel):
    """Source document from RAG retrieval."""

    content: str
    score: float
    metadata: dict = Field(default_factory=dict)


class ChatRequest(BaseModel):
    """Request schema for chat endpoint."""

    message: str = Field(..., min_length=1, max_length=2000, description="User message")
    conversation_history: List[ChatMessage] = Field(
        default_factory=list,
        description="Previous conversation messages",
    )
    use_rag: bool = Field(default=True, description="Whether to use RAG for context")


class ChatResponse(BaseModel):
    """Response schema for chat endpoint."""

    success: bool = True
    message: str = Field(..., description="Assistant response")
    sources: List[SourceDocument] = Field(
        default_factory=list,
        description="Source documents used for response",
    )
    conversation_id: Optional[str] = None


class IndexRequest(BaseModel):
    """Request to index documents."""

    documents: List[str] = Field(..., description="Documents to index")
    metadata: Optional[List[dict]] = Field(default=None, description="Optional metadata")


class IndexResponse(BaseModel):
    """Response from indexing."""

    success: bool = True
    message: str
    documents_indexed: int
