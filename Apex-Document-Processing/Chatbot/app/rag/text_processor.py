from typing import List
import re

from app.core.config import settings
from app.core.logging import get_logger


logger = get_logger("text_processor")


class TextProcessor:
    """Process and chunk text documents for RAG."""

    def __init__(
        self,
        chunk_size: int = None,
        chunk_overlap: int = None,
    ):
        self.chunk_size = chunk_size or settings.CHUNK_SIZE
        self.chunk_overlap = chunk_overlap or settings.CHUNK_OVERLAP

    def clean_text(self, text: str) -> str:
        """
        Clean and normalize text.

        Args:
            text: Raw text input

        Returns:
            Cleaned text
        """
        # Remove excessive whitespace
        text = re.sub(r"\s+", " ", text)
        # Remove special characters but keep punctuation
        text = re.sub(r"[^\w\s.,!?;:'\"-]", "", text)
        return text.strip()

    def chunk_text(self, text: str) -> List[str]:
        """
        Split text into overlapping chunks.

        Args:
            text: Text to chunk

        Returns:
            List of text chunks
        """
        cleaned_text = self.clean_text(text)
        chunks = []

        if len(cleaned_text) <= self.chunk_size:
            return [cleaned_text]

        start = 0
        while start < len(cleaned_text):
            end = start + self.chunk_size

            # Try to break at sentence boundary
            if end < len(cleaned_text):
                # Look for sentence ending within last 100 chars of chunk
                last_period = cleaned_text.rfind(".", start + self.chunk_size - 100, end)
                if last_period != -1:
                    end = last_period + 1

            chunk = cleaned_text[start:end].strip()
            if chunk:
                chunks.append(chunk)

            start = end - self.chunk_overlap

        logger.info(f"Created {len(chunks)} chunks from text")
        return chunks

    def load_file(self, file_path: str) -> str:
        """
        Load text from a file.

        Args:
            file_path: Path to the text file

        Returns:
            File contents as string
        """
        try:
            with open(file_path, "r", encoding="utf-8") as f:
                content = f.read()
            logger.info(f"Loaded file: {file_path}")
            return content
        except FileNotFoundError:
            logger.error(f"File not found: {file_path}")
            raise
        except Exception as e:
            logger.error(f"Error loading file {file_path}: {e}")
            raise

    def process_file(self, file_path: str) -> List[str]:
        """
        Load and chunk a text file.

        Args:
            file_path: Path to the text file

        Returns:
            List of text chunks
        """
        content = self.load_file(file_path)
        return self.chunk_text(content)
