import requests

from sqlalchemy.orm import Session
from app.core.database import SessionLocal
from app.models.job import Job

from app.services.embedding import get_embedding
from app.services.vector_db import store_job
from app.services.skill_extractor import extract_skills
from app.utils.text_cleaner import clean_text


REMOTIVE_URL = "https://remotive.com/api/remote-jobs"


def fetch_remotive_jobs():

    response = requests.get(REMOTIVE_URL)
    data = response.json()

    db: Session = SessionLocal()

    inserted = 0

    for item in data["jobs"]:

        title = item.get("title", "")
        company = item.get("company_name", "")
        description = clean_text(item.get("description", ""))
        location = item.get("candidate_required_location", "Remote")
        salary = item.get("salary", "")
        apply_url = item.get("url", "")

        exists = db.query(Job).filter(
            Job.title == title,
            Job.company == company
        ).first()

        if exists:
            continue

        # 🔥 IA skills extraction
        job_text = f"{title}\n{description}"
        skills = extract_skills(job_text)

        job = Job(
            title=title,
            company=company,
            description=description,
            location=location,
            salary=salary,
            apply_url=apply_url,
            source="Remotive",
            job_type="external",
            is_active=True,
            skills=skills
        )

        db.add(job)
        db.commit()
        db.refresh(job)

        # 🔥 Embedding + RAG
        embedding_text = " ".join([
            title,
            description,
            skills,
            location
        ])

        embedding = get_embedding(embedding_text)

        store_job(
            str(job.id),
            embedding_text,
            embedding
        )

        inserted += 1

    db.close()

    return {"message": "Remotive jobs inserted", "inserted": inserted}