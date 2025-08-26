from langchain_chroma import Chroma
from app.rag_pipeline.embedder import unique_docs, embedding

import os

persist_dir = "./db_dir"
dir_not_exitst = not os.path.exists(persist_dir)

if dir_not_exitst:
  os.mkdir(persist_dir)
  vectorstore = Chroma.from_documents(
    documents=unique_docs, 
    embedding=embedding, 
    persist_directory=persist_dir
  )
else:
  vectorstore = Chroma(
    persist_directory=persist_dir,
    embedding_function=embedding,
  )
  
  vectorstore.add_documents(unique_docs)

retriever = vectorstore.as_retriever(
  search_type="mmr", 
  search_kwargs={"k": 2, "fetch_k": 10}
)
