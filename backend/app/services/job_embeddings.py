from app.core.database import SessionLocal
from app.models.job import Job
from app.services.embedding import get_embedding
from app.services.vector_db import collection


def embed_jobs():

    db = SessionLocal()
    jobs = db.query(Job).all()

    for job in jobs:

        text = f"{job.title} {job.company} {job.description}"

        embedding = get_embedding(text)

        collection.add(
            ids=[str(job.id)],
            documents=[text],
            embeddings=[embedding]
        )

    db.close()

    return {"message": "Jobs embedded successfully"}