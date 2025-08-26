from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1 import rag_routes

app = FastAPI()

app.add_middleware(
  CORSMiddleware,
  allow_origins=  "*",
  allow_credentials = True,
  allow_methods = ["*"],
  allow_headers = ["*"],
)

app.include_router(rag_routes.router)

if __name__ == "__main__":
  import uvicorn
  uvicorn.run(app, host="127.0.0.1", port=8000)
