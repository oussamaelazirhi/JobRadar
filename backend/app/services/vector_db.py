import chromadb

client = chromadb.PersistentClient(path="./chroma_db")

cv_collection = client.get_or_create_collection(
    name="cv_collection"
)

job_collection = client.get_or_create_collection(
    name="job_collection"
)

# STORE CV
def store_cv(user_id: str, text: str, embedding: list):

    cv_collection.upsert(

        ids=[str(user_id)],

        documents=[text],

        embeddings=[embedding]

    )

# STORE JOB
def store_job(job_id: str, text: str, embedding: list):
    job_collection.add(
        ids=[str(job_id)],
        documents=[text],
        embeddings=[embedding]
    )

# SEARCH SIMILAR CVs
def search_similar_cv(embedding: list, k: int = 5):
    return cv_collection.query(
        query_embeddings=[embedding],
        n_results=k,
        include=["documents", "distances"]
    )

# SEARCH SIMILAR JOBs
def search_similar_job(embedding: list, k: int = 5):
    return job_collection.query(
        query_embeddings=[embedding],
        n_results=k,
        include=["documents", "distances"]
    )

# GET ALL CVs
def get_all_cvs():
    return cv_collection.get(include=["documents", "embeddings"])