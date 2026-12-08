import requests

from sqlalchemy.orm import Session
from app.core.database import SessionLocal
from app.models.job import Job

from app.services.embedding import get_embedding
from app.services.vector_db import store_job
from app.services.skill_extractor import extract_skills
from app.utils.text_cleaner import clean_text


REMOTEOK_URL = "https://remoteok.com/api"


def fetch_remote_jobs():

    response = requests.get(
        REMOTEOK_URL,
        headers={"User-Agent": "Mozilla/5.0"}
    )

    data = response.json()

    db: Session = SessionLocal()

    inserted = 0

    for item in data[1:]:

        title = item.get("position", "")
        company = item.get("company", "")
        description = clean_text(item.get("description", ""))
        location = item.get("location", "Remote")
        salary = str(item.get("salary", "") or "")
        apply_url = item.get("url", "")

        exists = db.query(Job).filter(
            Job.title == title,
            Job.company == company
        ).first()

        if exists:
            continue

        # 🔥 IA extraction skills
        job_text = f"{title}\n{description}"
        skills = extract_skills(job_text)

        job = Job(
            title=title,
            company=company,
            description=description,
            location=location,
            salary=salary,
            apply_url=apply_url,
            source="RemoteOK",
            job_type="external",
            is_active=True,
            skills=skills
        )

        db.add(job)
        db.commit()
        db.refresh(job)

        # 🔥 Embedding + RAG
        embedding_text = f"""
        Title: {title}
        Description: {description}
        Skills: {skills}
        Location: {location}
        """

        embedding = get_embedding(embedding_text)

        store_job(
            str(job.id),
            embedding_text,
            embedding
        )

        inserted += 1

    db.close()

    return {"message": "RemoteOK jobs inserted", "inserted": inserted}