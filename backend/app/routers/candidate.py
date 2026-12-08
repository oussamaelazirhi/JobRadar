from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import SessionLocal
from app.core.dependencies import get_current_user

from app.models.job import Job
from app.models.user import User
from sqlalchemy import func
from app.models.application import Application

from app.services.embedding import get_embedding
from app.services.vector_db import search_similar_cv
from app.services.matcher_llm import analyze_match

router = APIRouter(prefix="/candidate", tags=["Candidate"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/jobs")
def get_candidate_jobs(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    jobs = db.query(Job).filter(Job.is_active == True).all()

    candidate_skills = ""

    if current_user.skills:
        candidate_skills = current_user.skills.lower()

    candidate_set = set(
        s.strip()
        for s in candidate_skills.split(",")
        if s.strip()
    )

    results = []

    for job in jobs:

        job_skills = ""

        if job.skills:
            job_skills = job.skills.lower()

        job_set = set(
            s.strip()
            for s in job_skills.split(",")
            if s.strip()
        )

        common = candidate_set.intersection(job_set)

        if len(job_set) > 0:
            score = round(len(common) / len(job_set) * 100)
        else:
            score = 0

        results.append({

            "id": job.id,
            "title": job.title,
            "company": job.company,
            "location": job.location,
            "salary": job.salary,
            "source": job.source,
            "apply_url": job.apply_url,
            "job_type": job.job_type,

            "ai_score": score,

            "ai_explanation":
                f"{len(common)} matching skills found."

        })
    results = [job for job in results if job["ai_score"] > 0]
    results.sort(
        key=lambda x: x["ai_score"],
        reverse=True
    )
    print("USER :", current_user.email)
    print("SKILLS :", current_user.skills)
    print("TOTAL JOBS :", len(jobs))

    return results
@router.get("/dashboard")
def candidate_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    jobs = get_candidate_jobs(db, current_user)

    matching_jobs = len([j for j in jobs if j["ai_score"] > 0])

    applications = db.query(Application).filter(
        Application.candidate_id == current_user.id
    ).all()

    applications_count = len(applications)

    if applications_count > 0:

        avg_score = round(
            sum(a.ai_score for a in applications) /
            applications_count,
            1
        )

    else:

        avg_score = 0
    skills_count = 0

    if current_user.skills:
     skills_count = len(
        [s for s in current_user.skills.split(",") if s.strip()]
    )

    return {

        "matching_jobs": matching_jobs,

        "applications": applications_count,

        "average_ai_score": avg_score,

        "skills_detected": skills_count 
    }