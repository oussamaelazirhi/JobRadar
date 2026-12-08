from sqlalchemy.orm import Session

from app.models.job import Job
from app.models.user import User


def get_recommended_jobs(
    db: Session,
    candidate: User
):

    jobs = db.query(Job).filter(
        Job.is_active == True
    ).all()

    recommendations = []

    for job in jobs:

        # Le vrai matching IA sera appelé ici
        score = 0

        recommendations.append({

            "id": job.id,

            "title": job.title,

            "company": job.company,

            "location": job.location,

            "salary": job.salary,

            "source": job.source,

            "job_type": job.job_type,

            "apply_url": job.apply_url,

            "score": score

        })

    return recommendations