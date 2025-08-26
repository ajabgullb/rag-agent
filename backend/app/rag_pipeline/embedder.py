from langchain.text_splitter import RecursiveCharacterTextSplitter
from langchain_community.document_loaders import PyPDFLoader
from langchain_ollama import OllamaEmbeddings

import hashlib

# Generating ids for documents
def generate_id(text):
  return hashlib.sha256(text.encode('utf-8')).hexdigest()

loader = PyPDFLoader("app/pdf_files/data-preprocessing.pdf")
doc = loader.load()

text_splitter = RecursiveCharacterTextSplitter(chunk_size=1000, chunk_overlap=200)
chunks = text_splitter.split_documents(doc)

unique_docs = []
seen_ids = set()

for chunk in chunks:
  chunk_id = generate_id(chunk.page_content)

  if chunk_id not in seen_ids:
    chunk.metadata["chunk_id"] = chunk_id
    unique_docs.append(chunk)
    seen_ids.add(chunk_id)

embedding = OllamaEmbeddings(model="mxbai-embed-large")
