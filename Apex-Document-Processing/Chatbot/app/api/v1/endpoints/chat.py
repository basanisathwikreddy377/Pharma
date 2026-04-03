from fastapi import APIRouter, HTTPException, status

from app.schemas.chat import (
    ChatRequest,
    ChatResponse,
    IndexRequest,
    IndexResponse,
)
from app.schemas.base import ErrorResponse, BaseResponse
from app.services.chat_service import chat_service
from app.core.logging import get_logger


router = APIRouter(prefix="/chat", tags=["Chat"])
logger = get_logger("chat_endpoint")


@router.post(
    "",
    response_model=ChatResponse,
    responses={
        500: {"model": ErrorResponse, "description": "Internal server error"},
    },
    summary="Chat with AI",
    description="Send a message and receive an AI-generated response with RAG context",
)
async def chat(request: ChatRequest) -> ChatResponse:
    """
    Chat with the AI assistant.

    - **message**: User's message/question
    - **conversation_history**: Optional previous messages for context
    - **use_rag**: Whether to use RAG for context retrieval (default: true)
    """
    logger.info(f"Chat request received: {request.message[:50]}...")

    try:
        response = chat_service.chat(request)
        logger.info("Chat response generated successfully")
        return response
    except Exception as e:
        logger.error(f"Chat error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error processing chat request: {str(e)}",
        )


@router.post(
    "/index",
    response_model=IndexResponse,
    summary="Index Documents",
    description="Add documents to the knowledge base",
)
async def index_documents(request: IndexRequest) -> IndexResponse:
    """
    Index documents into the knowledge base.

    - **documents**: List of text documents to index
    - **metadata**: Optional metadata for each document
    """
    logger.info(f"Indexing {len(request.documents)} documents")

    try:
        count = chat_service.add_documents(request.documents, request.metadata)
        return IndexResponse(
            message=f"Successfully indexed {count} document chunks",
            documents_indexed=count,
        )
    except Exception as e:
        logger.error(f"Indexing error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error indexing documents: {str(e)}",
        )


@router.post(
    "/index/file",
    response_model=IndexResponse,
    summary="Index Knowledge File",
    description="Index the default knowledge base file",
)
async def index_knowledge_file() -> IndexResponse:
    """Index the default apex-data.txt knowledge file."""
    logger.info("Indexing knowledge file")

    try:
        count = chat_service.index_knowledge_base()
        if count == 0:
            return IndexResponse(
                success=False,
                message="Knowledge file not found or empty",
                documents_indexed=0,
            )
        return IndexResponse(
            message=f"Successfully indexed {count} chunks from knowledge file",
            documents_indexed=count,
        )
    except Exception as e:
        logger.error(f"File indexing error: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error indexing file: {str(e)}",
        )


@router.delete(
    "/index",
    response_model=BaseResponse,
    summary="Clear Knowledge Base",
    description="Remove all documents from the knowledge base",
)
async def clear_index() -> BaseResponse:
    """Clear all documents from the knowledge base."""
    logger.info("Clearing knowledge base")
    chat_service.clear_knowledge_base()
    return BaseResponse(message="Knowledge base cleared successfully")


@router.get(
    "/status",
    summary="Knowledge Base Status",
    description="Get the current status of the knowledge base",
)
async def get_status() -> dict:
    """Get knowledge base status."""
    return {
        "status": "healthy",
        "document_count": chat_service.document_count,
    }


@router.get(
    "/health",
    summary="Health Check",
    description="Check if the chat service is running",
)
async def health_check() -> dict:
    """Health check endpoint for chat service."""
    return {"status": "healthy", "service": "chat"}
