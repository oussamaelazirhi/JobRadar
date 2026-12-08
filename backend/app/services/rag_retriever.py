from app.services.vector_db import search_similar_cv
from app.services.embedding import get_embedding


def match_job_to_cvs(job_text: str):

    # 1. embedding job
    job_embedding = get_embedding(job_text)

    # 2. search top CVs
    results = search_similar_cv(job_embedding, k=5)

    # 3. format output propre
    matches = []

    for i in range(len(results["ids"][0])):

        matches.append({
            "cv_id": results["ids"][0][i],
            "similarity_score": float(results["distances"][0][i]),
            "preview": results["documents"][0][i][:300]
        })

    return {
        "job": job_text,
        "matches": matches
    }