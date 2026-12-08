from sqlalchemy.orm import Session

from app.core.database import SessionLocal
from app.models.job import Job

from app.services.matching import match_job


def match_all_jobs():

    db: Session = SessionLocal()

    jobs = db.query(Job).all()

    results = []

    for job in jobs:

        matches = match_job(job.description)

        results.append({
            "job_title": job.title,
            "company": job.company,
            "matches": matches
        })

    db.close()

    return results