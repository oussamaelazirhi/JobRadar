from app.services.embedding import get_embedding
from app.services.vector_db import store_job

from app.services.remoteok_api import fetch_remote_jobs
from app.services.remotive_api import fetch_remotive_jobs

from app.models.job import Job
from app.core.database import SessionLocal


def run_job_ingestion():

    db = SessionLocal()

    jobs = []

    jobs.extend(fetch_remote_jobs())

    jobs.extend(fetch_remotive_jobs())

    added = 0

    for job in jobs:

        existing = db.query(Job).filter(
            Job.title == job["title"],
            Job.company == job["company"]
        ).first()

        if existing:
            continue

        new_job = Job(**job)

        db.add(new_job)

        db.commit()

        db.refresh(new_job)

        text = f"""
        {new_job.title}

        {new_job.company}

        {new_job.description}

        {new_job.skills}

        {new_job.location}
        """

        embedding = get_embedding(text)

        store_job(
            str(new_job.id),
            text,
            embedding
        )

        added += 1

    db.close()

    return {
        "jobs_added": added
    }