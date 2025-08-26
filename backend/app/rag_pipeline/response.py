from langchain_ollama import OllamaLLM
from langchain.prompts import PromptTemplate

from app.rag_pipeline.retriever import retriever


llm = OllamaLLM(model="llama3.2")

template = """
  You are a helpful assistant, and your job is to answer the user's query based on the context provided.
  
  Here's the user's query: {query}
  Here's the Context to answer user's query: {context}
"""

def generate_response(query: str) -> str:
  prompt = PromptTemplate.from_template(template)
  chain = prompt | llm

  if query == "":
    return "Query is empty"
  else:
    context = retriever.invoke(query)

  context_content = "\n".join([doc.page_content for doc in context])

  llm_response = chain.invoke(
    {
      "query": query,
      "context": context_content,
    }
  )

  return llm_response
