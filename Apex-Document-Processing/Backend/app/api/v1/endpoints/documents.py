from fastapi import APIRouter, HTTPException, UploadFile, File, Depends, status
from typing import List, Optional
from datetime import datetime

from app.models.document import (
    Document,
    DocumentCreate,
    get_user_documents,
    create_document,
    get_document_by_id,
    fake_documents_db,
)
from app.services.auth_service import AuthService


router = APIRouter(prefix="/documents", tags=["Documents"])


@router.get("/", response_model=List[Document])
async def read_documents(user_id: int):
    """
    Retrieve all documents for a user.
    """
    return get_user_documents(user_id)


@router.post("/upload", response_model=Document)
async def upload_document(
    user_id: int, file: UploadFile = File(...), title: Optional[str] = None
):
    """
    Upload and process a new document.
    """
    # Create the document entry
    doc_in = DocumentCreate(
        title=title or file.filename,
        filename=file.filename,
        file_type=file.filename.split(".")[-1] if "." in file.filename else "unknown",
        status="completed",
        content_type=file.content_type,
        size_bytes=0,  # In-memory mock
        user_id=user_id,
    )

    # Process the file (mock AI extraction)
    # real implementation would use OCR or a LLM

    new_doc = create_document(doc_in, len(fake_documents_db) + 1)

    # Mock some extraction
    new_doc.summary = "Extracted summary of document content. This is a placeholder for actual AI-powered extraction."
    new_doc.extracted_data = (
        '{"doc_type": "invoice", "vendor": "Pharma Labs", "amount": "1,200.00"}'
    )

    return new_doc


@router.get("/{document_id}", response_model=Document)
async def read_document(document_id: int):
    """
    Get a specific document by ID.
    """
    doc = get_document_by_id(document_id)
    if not doc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND, detail="Document not found"
        )
    return doc
