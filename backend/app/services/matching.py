from app.services.embedding import get_embedding
from app.services.vector_db import search_similar_cv
from app.services.matcher_llm import analyze_match


def match_job(job_text: str):

    job_embedding = get_embedding(job_text)

    results = search_similar_cv(
        embedding=job_embedding,
        k=3
    )

    formatted_results = []

    if not results["ids"]:
        return []

    ids = results["ids"][0]
    documents = results["documents"][0]
    distances = results["distances"][0]

    for i in range(len(ids)):

        distance = distances[i]

        similarity_score = round(
            (1 - distance) * 100,
            2
        )

        if similarity_score < 0:
            similarity_score = 0

        # appel agent IA
        # ai_analysis = analyze_match(
        #     cv_text=documents[i],
        #     job_text=job_text
        # )

        formatted_results.append({
            "cv_id": ids[i],
            "similarity_score": f"{similarity_score}%",
            "preview": documents[i][:300],
            # "ai_analysis": ai_analysis
        })

    return formatted_results