from typing import List, Optional
import uuid

from app.core.logging import get_logger
from app.core.config import settings
from app.rag.vector_store import VectorStore
from app.rag.text_processor import TextProcessor
from app.services.llm_service import LLMService
from app.schemas.chat import (
    ChatRequest,
    ChatResponse,
    SourceDocument,
)


logger = get_logger("chat_service")


class ChatService:
    """Main chat service combining RAG and LLM."""

    def __init__(self):
        self.vector_store = VectorStore()
        self.text_processor = TextProcessor()
        self.llm_service = LLMService()

    def chat(self, request: ChatRequest) -> ChatResponse:
        """
        Process a chat request.

        Args:
            request: Chat request with message and history

        Returns:
            Chat response with answer and sources
        """
        logger.info(f"Processing chat request: {request.message[:50]}...")

        sources = []
        context = ""

        # Retrieve relevant context if RAG is enabled
        if request.use_rag and self.vector_store.count > 0:
            results = self.vector_store.search(request.message)
            sources = [
                SourceDocument(
                    content=doc,
                    score=score,
                    metadata=meta,
                )
                for doc, score, meta in results
            ]
            context = "\n\n".join([s.content for s in sources])
            logger.info(f"Retrieved {len(sources)} relevant documents")

        # Generate response
        response_text = self.llm_service.generate_response(
            user_message=request.message,
            context=context,
            conversation_history=request.conversation_history,
        )

        return ChatResponse(
            message=response_text,
            sources=sources,
            conversation_id=str(uuid.uuid4()),
        )

    def index_knowledge_base(self, file_path: Optional[str] = None) -> int:
        """
        Index the knowledge base file.

        Args:
            file_path: Path to knowledge file (defaults to config)

        Returns:
            Number of chunks indexed
        """
        file_path = file_path or settings.KNOWLEDGE_FILE

        try:
            chunks = self.text_processor.process_file(file_path)
            metadata = [{"source": file_path, "chunk_index": i} for i in range(len(chunks))]
            self.vector_store.add_documents(chunks, metadata)
            logger.info(f"Indexed {len(chunks)} chunks from {file_path}")
            return len(chunks)
        except FileNotFoundError:
            logger.warning(f"Knowledge file not found: {file_path}")
            return 0

    def add_documents(self, documents: List[str], metadata: List[dict] = None) -> int:
        """
        Add documents to the knowledge base.

        Args:
            documents: List of documents to add
            metadata: Optional metadata for documents

        Returns:
            Number of documents added
        """
        all_chunks = []
        all_metadata = []

        for i, doc in enumerate(documents):
            chunks = self.text_processor.chunk_text(doc)
            all_chunks.extend(chunks)
            doc_meta = metadata[i] if metadata and i < len(metadata) else {}
            all_metadata.extend([{**doc_meta, "chunk_index": j} for j in range(len(chunks))])

        self.vector_store.add_documents(all_chunks, all_metadata)
        return len(all_chunks)

    def clear_knowledge_base(self) -> None:
        """Clear all documents from the knowledge base."""
        self.vector_store.clear()
        logger.info("Knowledge base cleared")

    @property
    def document_count(self) -> int:
        """Return number of documents in knowledge base."""
        return self.vector_store.count


# Global chat service instance
chat_service = ChatService()
