
from fastapi import APIRouter, HTTPException
from app.models.rag_models import ChatRequest, ChatResponse
from app.rag_pipeline.response import generate_response

import logging

# Set up logging
logging.basicConfig(level=logging.DEBUG)
logger = logging.getLogger(__name__)

router = APIRouter()

@router.post("/")
async def chat(request: ChatRequest):
  try:
    logger.info(f"Recieved Request: {request}")
    
    query = request.query
    logger.info(f"Extracted Query: {query}")
    
    response: ChatResponse = generate_response(query)
    return {"response": response}
  except Exception as e:
    logger.error(f"Error: {e}")
    raise HTTPException(status_code=500, detail=str(e))

@router.get("/")
async def health_check():
  return {"status": "ok", "message": "Chat endpoint is working"}
