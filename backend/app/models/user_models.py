from pydantic import BaseModel
from typing import List, Optional


class User(BaseModel):
  id: int
  username: str
  email: str
  password: str


class CreateUser(BaseModel):
  username: str
  email: str
  password: str

  
class UpdateUser(BaseModel):
  username: Optional[str] = None
  email: Optional[str] = None
  password: Optional[str] = None

class DeleteUser(BaseModel):
  id: int  

