from typing import List, Optional

from app.core.config import settings
from app.core.logging import get_logger
from app.schemas.chat import ChatMessage


logger = get_logger("llm_service")


class LLMService:
    """Service for interacting with LLM."""

    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or settings.OPENAI_API_KEY
        self.model = settings.LLM_MODEL
        self.temperature = settings.LLM_TEMPERATURE
        self.max_tokens = settings.LLM_MAX_TOKENS
        self._client = None

    @property
    def client(self):
        """Lazy load OpenAI client."""
        if self._client is None:
            try:
                from openai import OpenAI

                self._client = OpenAI(api_key=self.api_key)
            except ImportError:
                logger.warning("OpenAI not installed, using mock responses")
                self._client = "mock"
        return self._client

    def generate_response(
        self,
        user_message: str,
        context: str = "",
        conversation_history: List[ChatMessage] = None,
    ) -> str:
        """
        Generate a response using the LLM.

        Args:
            user_message: The user's message
            context: RAG context to include
            conversation_history: Previous conversation messages

        Returns:
            Generated response
        """
        messages = self._build_messages(user_message, context, conversation_history)

        if self.client == "mock" or not self.api_key:
            return self._mock_response(user_message, context)

        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                temperature=self.temperature,
                max_tokens=self.max_tokens,
            )
            return response.choices[0].message.content
        except Exception as e:
            logger.error(f"LLM error: {e}")
            return self._mock_response(user_message, context)

    def _build_messages(
        self,
        user_message: str,
        context: str,
        conversation_history: List[ChatMessage] = None,
    ) -> List[dict]:
        """Build messages array for LLM."""
        messages = []

        # System message
        system_prompt = self._get_system_prompt(context)
        messages.append({"role": "system", "content": system_prompt})

        # Conversation history
        if conversation_history:
            for msg in conversation_history[-10:]:  # Last 10 messages
                messages.append(
                    {
                        "role": msg.role.value,
                        "content": msg.content,
                    }
                )

        # Current user message
        messages.append({"role": "user", "content": user_message})

        return messages

    def _get_system_prompt(self, context: str) -> str:
        base_prompt = """You are an AI assistant for Pharma Pharmaceuticals.

    You MUST answer using ONLY the provided Approved Documentation Context.

    If the answer is present anywhere in the context, extract it and respond clearly and professionally.

    If the answer is NOT present in the context, respond exactly with:
    "I don't have information about that in the approved documentation."

    Do NOT use outside knowledge.
    Do NOT hallucinate.
    Do NOT say the context is insufficient if the answer clearly appears in it.
    """

        if context:
            return f"""{base_prompt}

Approved Documentation Context:
{context}"""

        return base_prompt

    def _mock_response(self, user_message: str, context: str) -> str:
        """Generate a mock response for testing."""
        if context:
            return f"Based on the available information: This is a mock response to your question about '{user_message[:50]}...'. In production, this would be answered by the LLM using the retrieved context."
        return f"This is a mock response to: '{user_message[:50]}...'. Configure OPENAI_API_KEY for actual LLM responses."
