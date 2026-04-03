from typing import List, Optional
import hashlib
import json
import os

from app.core.config import settings
from app.core.logging import get_logger


logger = get_logger("embeddings")


class EmbeddingService:
    """Service for generating text embeddings."""

    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or settings.OPENAI_API_KEY
        self.model = settings.EMBEDDING_MODEL
        self._client = None
        self._cache_dir = os.path.join(settings.DATA_DIR, "embedding_cache")
        os.makedirs(self._cache_dir, exist_ok=True)

    @property
    def client(self):
        """Lazy load OpenAI client."""
        if self._client is None:
            try:
                from openai import OpenAI
                self._client = OpenAI(api_key=self.api_key)
            except ImportError:
                logger.warning("OpenAI not installed, using mock embeddings")
                self._client = "mock"
        return self._client

    def _get_cache_key(self, text: str) -> str:
        """Generate cache key for text."""
        return hashlib.md5(text.encode()).hexdigest()

    def _get_cached_embedding(self, text: str) -> Optional[List[float]]:
        """Get cached embedding if exists."""
        cache_key = self._get_cache_key(text)
        cache_file = os.path.join(self._cache_dir, f"{cache_key}.json")
        if os.path.exists(cache_file):
            with open(cache_file, "r") as f:
                return json.load(f)
        return None

    def _cache_embedding(self, text: str, embedding: List[float]) -> None:
        """Cache embedding to file."""
        cache_key = self._get_cache_key(text)
        cache_file = os.path.join(self._cache_dir, f"{cache_key}.json")
        with open(cache_file, "w") as f:
            json.dump(embedding, f)

    def _mock_embedding(self, text: str) -> List[float]:
        """Generate a mock embedding for testing without API key."""
        import random
        random.seed(hash(text) % 2**32)
        return [random.uniform(-1, 1) for _ in range(1536)]

    def embed_text(self, text: str) -> List[float]:
        """
        Generate embedding for a single text.

        Args:
            text: Text to embed

        Returns:
            Embedding vector
        """
        # Check cache
        cached = self._get_cached_embedding(text)
        if cached:
            return cached

        # Generate embedding
        if self.client == "mock" or not self.api_key:
            logger.debug("Using mock embedding")
            embedding = self._mock_embedding(text)
        else:
            response = self.client.embeddings.create(
                input=text,
                model=self.model,
            )
            embedding = response.data[0].embedding

        # Cache result
        self._cache_embedding(text, embedding)
        return embedding

    def embed_texts(self, texts: List[str]) -> List[List[float]]:
        """
        Generate embeddings for multiple texts.

        Args:
            texts: List of texts to embed

        Returns:
            List of embedding vectors
        """
        embeddings = []
        for text in texts:
            embedding = self.embed_text(text)
            embeddings.append(embedding)
        logger.info(f"Generated {len(embeddings)} embeddings")
        return embeddings
