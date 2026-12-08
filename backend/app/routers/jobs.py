from fastapi import APIRouter
from pydantic import BaseModel
from app.services.job_ingestion import run_job_ingestion
from app.services.matching import match_job
from app.models.job import Job
from sqlalchemy.orm import Session
from app.core.dependencies import get_current_user
from app.services.recommendation_service import get_recommended_jobs
from app.models.user import User
from fastapi import Depends
from app.core.database import SessionLocal

router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"]
)


class JobRequest(BaseModel):
    description: str


@router.post("/match")
def match_jobs(job: JobRequest):

    results = match_job(job.description)

    return {
        "matches": results
    }
@router.get("/ingest")
def ingest_jobs():

    return run_job_ingestion()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/")
def get_jobs(db: Session = Depends(get_db)):

    jobs = db.query(Job).all()

    results = []

    for job in jobs:

        results.append({

            "id": job.id,

            "title": job.title,

            "company": job.company,

            "company_name": job.company_name,

            "description": job.description,

            "location": job.location,

            "salary": job.salary,

            "skills": job.skills,

            "source": job.source,

            "job_type": job.job_type

        })

    return {

        "jobs": results

    }
@router.get("/recommended")
def recommended_jobs(

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    return get_recommended_jobs(
        db,
        current_user
    )