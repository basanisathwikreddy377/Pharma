from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel


class DocumentBase(BaseModel):
    title: str
    filename: str
    file_type: Optional[str] = None
    status: str = "pending"  # pending, processing, completed, error
    content_type: Optional[str] = None
    size_bytes: Optional[int] = 0


class DocumentCreate(DocumentBase):
    user_id: int


class DocumentUpdate(BaseModel):
    title: Optional[str] = None
    status: Optional[str] = None
    summary: Optional[str] = None
    extracted_data: Optional[str] = None


class Document(DocumentBase):
    id: int
    user_id: int
    summary: Optional[str] = None
    extracted_data: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# In-memory document storage
fake_documents_db: List[Document] = []


def create_document(doc_in: DocumentCreate, doc_id: int) -> Document:
    """Create a new document in the fake database."""
    now = datetime.utcnow()
    document = Document(
        id=doc_id,
        created_at=now,
        updated_at=now,
        **doc_in.model_dump(),
    )
    fake_documents_db.append(document)
    return document


def get_user_documents(user_id: int) -> List[Document]:
    """Get all documents belonging to a user from the fake database."""
    return [doc for doc in fake_documents_db if doc.user_id == user_id]


def get_document_by_id(doc_id: int) -> Optional[Document]:
    """Get a document by ID from the fake database."""
    for doc in fake_documents_db:
        if doc.id == doc_id:
            return doc
    return None
