from fastapi import APIRouter
from app.services.chat_service import chat_service
from app.schemas.chat import ChatRequest, ChatResponse

from app.api.v1.endpoints import chat

api_router = APIRouter()

@api_router.post("/chatbot", response_model=ChatResponse)
async def chatbot(request: ChatRequest):
    return chat_service.chat(request)


# Include all endpoint routers
api_router.include_router(chat.router)
