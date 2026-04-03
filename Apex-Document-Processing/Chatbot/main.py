from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.logging import logger, setup_logging
from app.api.v1.router import api_router
from app.services.chat_service import chat_service

from app.schemas.chat import ChatRequest, ChatResponse


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application lifespan handler for startup and shutdown events."""
    # Startup
    logger.info("Starting up Pharma Chatbot RAG API...")
    setup_logging()

    # Auto-index knowledge base on startup
    try:
        count = chat_service.index_knowledge_base()
        if count > 0:
            logger.info(f"Auto-indexed {count} chunks from knowledge base")
        else:
            logger.warning(
                "No knowledge base file found. Add data/apex-data.txt to enable RAG."
            )
    except Exception as e:
        logger.warning(f"Could not auto-index knowledge base: {e}")

    logger.info(f"Application started: {settings.APP_NAME} v{settings.APP_VERSION}")
    logger.info(f"Running on port {settings.PORT}")
    yield

    # Shutdown
    logger.info("Shutting down application...")


def create_application() -> FastAPI:
    """Create and configure the FastAPI application."""
    app = FastAPI(
        title=settings.APP_NAME,
        version=settings.APP_VERSION,
        description="RAG-powered Chatbot API for Pharma Document Processing",
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
        lifespan=lifespan,
    )

    # CORS middleware
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.CORS_ORIGINS,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # Include API router
    app.include_router(api_router, prefix=settings.API_V1_PREFIX)

    return app


app = create_application()


@app.get("/", tags=["Root"])
async def root() -> dict:
    """Root endpoint."""
    return {
        "message": "Welcome to Pharma Chatbot RAG API",
        "version": settings.APP_VERSION,
        "docs": "/docs",
        "chat_endpoint": f"{settings.API_V1_PREFIX}/chat",
    }


@app.post("/chatbot", response_model=ChatResponse)
async def chatbot_root(request: ChatRequest):
    return chat_service.chat(request)


@app.get("/health", tags=["Health"])
async def health_check() -> dict:
    """Health check endpoint."""
    return {
        "status": "healthy",
        "app": settings.APP_NAME,
        "knowledge_base_docs": chat_service.document_count,
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
        log_level=settings.LOG_LEVEL.lower(),
    )
