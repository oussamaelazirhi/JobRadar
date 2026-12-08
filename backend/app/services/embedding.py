# from sentence_transformers import SentenceTransformer

# model = SentenceTransformer('all-MiniLM-L6-v2')

# def get_embedding(text: str):
#     return model.encode(text).tolist()

from langchain_ollama import OllamaEmbeddings

embedding_model = OllamaEmbeddings(
    model="nomic-embed-text"
)


def get_embedding(text: str):
    return embedding_model.embed_query(text)