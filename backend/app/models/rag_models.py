from pydantic import BaseModel, Field
from typing import List, Optional


class ChatRequest(BaseModel):
  query: str
  # history: Optional[List[str]] = Field(default_factory=list)


class ChatResponse(BaseModel):
  response: str
  # history: Optional[List[str]] = Field(default_factory=list)


class Document(BaseModel):
  id: int
  title: str
  content: str
