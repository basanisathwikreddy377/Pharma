from typing import List, Tuple, Optional
import json
import os
import numpy as np

from app.core.config import settings
from app.core.logging import get_logger
from app.rag.embeddings import EmbeddingService


logger = get_logger("vector_store")


class VectorStore:
    """Simple vector store for RAG using numpy."""

    def __init__(self, store_path: Optional[str] = None):
        self.store_path = store_path or settings.VECTOR_STORE_PATH
        self.embedding_service = EmbeddingService()
        self.documents: List[str] = []
        self.embeddings: Optional[np.ndarray] = None
        self.metadata: List[dict] = []

        os.makedirs(self.store_path, exist_ok=True)
        self._load_store()

    def _load_store(self) -> None:
        """Load existing vector store from disk."""
        docs_path = os.path.join(self.store_path, "documents.json")
        embeddings_path = os.path.join(self.store_path, "embeddings.npy")
        metadata_path = os.path.join(self.store_path, "metadata.json")

        if os.path.exists(docs_path) and os.path.exists(embeddings_path):
            with open(docs_path, "r", encoding="utf-8") as f:
                self.documents = json.load(f)
            self.embeddings = np.load(embeddings_path)
            if os.path.exists(metadata_path):
                with open(metadata_path, "r", encoding="utf-8") as f:
                    self.metadata = json.load(f)
            logger.info(f"Loaded {len(self.documents)} documents from store")

    def _save_store(self) -> None:
        """Save vector store to disk."""
        docs_path = os.path.join(self.store_path, "documents.json")
        embeddings_path = os.path.join(self.store_path, "embeddings.npy")
        metadata_path = os.path.join(self.store_path, "metadata.json")

        with open(docs_path, "w", encoding="utf-8") as f:
            json.dump(self.documents, f)
        if self.embeddings is not None:
            np.save(embeddings_path, self.embeddings)
        with open(metadata_path, "w", encoding="utf-8") as f:
            json.dump(self.metadata, f)
        logger.info(f"Saved {len(self.documents)} documents to store")

    def add_documents(
        self,
        documents: List[str],
        metadata: Optional[List[dict]] = None,
    ) -> None:
        """
        Add documents to the vector store.

        Args:
            documents: List of text documents
            metadata: Optional metadata for each document
        """
        if not documents:
            return

        # Generate embeddings
        new_embeddings = self.embedding_service.embed_texts(documents)
        new_embeddings_array = np.array(new_embeddings)

        # Add to store
        self.documents.extend(documents)
        if self.embeddings is None:
            self.embeddings = new_embeddings_array
        else:
            self.embeddings = np.vstack([self.embeddings, new_embeddings_array])

        # Add metadata
        if metadata:
            self.metadata.extend(metadata)
        else:
            self.metadata.extend([{} for _ in documents])

        self._save_store()
        logger.info(f"Added {len(documents)} documents to vector store")

    def search(
        self,
        query: str,
        top_k: int = None,
    ) -> List[Tuple[str, float, dict]]:
        """
        Search for similar documents.

        Args:
            query: Search query
            top_k: Number of results to return

        Returns:
            List of (document, score, metadata) tuples
        """
        if not self.documents or self.embeddings is None:
            logger.warning("Vector store is empty")
            return []

        top_k = top_k or settings.TOP_K_RESULTS

        # Generate query embedding
        query_embedding = np.array(self.embedding_service.embed_text(query))

        # Compute cosine similarity
        similarities = self._cosine_similarity(query_embedding, self.embeddings)

        # Get top k results
        top_indices = np.argsort(similarities)[::-1][:top_k]

        results = []
        for idx in top_indices:
            results.append((
                self.documents[idx],
                float(similarities[idx]),
                self.metadata[idx] if idx < len(self.metadata) else {},
            ))

        logger.info(f"Found {len(results)} results for query")
        return results

    def _cosine_similarity(
        self,
        query: np.ndarray,
        documents: np.ndarray,
    ) -> np.ndarray:
        """Compute cosine similarity between query and documents."""
        query_norm = query / (np.linalg.norm(query) + 1e-8)
        docs_norm = documents / (np.linalg.norm(documents, axis=1, keepdims=True) + 1e-8)
        return np.dot(docs_norm, query_norm)

    def clear(self) -> None:
        """Clear the vector store."""
        self.documents = []
        self.embeddings = None
        self.metadata = []
        self._save_store()
        logger.info("Vector store cleared")

    @property
    def count(self) -> int:
        """Return number of documents in store."""
        return len(self.documents)
