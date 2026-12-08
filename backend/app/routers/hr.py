from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.models.job import Job
from app.models.application import Application
from app.core.dependencies import get_current_user
from app.core.database import SessionLocal
from app.models.user import User
from fastapi import HTTPException
from pydantic import BaseModel
from app.services.embedding import get_embedding
from app.services.vector_db import store_job
from app.services.matcher_llm import analyze_match
from pydantic import BaseModel

router = APIRouter(
    prefix="/hr",
    tags=["HR"]
)

# DB



class JobUpdate(BaseModel):

    title: str
    description: str
    skills: str
    location: str
    salary: str

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
#modifier job get
@router.get("/jobs/{job_id}")
def get_job(
    job_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    job = db.query(Job).filter(
        Job.id == job_id,
        Job.hr_id == current_user.id
    ).first()

    if not job:
        return {"message": "Job not found"}

    return job


# //modifier job
@router.put("/jobs/{job_id}")
def update_job(
    job_id: int,
    job_data: JobUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    job = db.query(Job).filter(
        Job.id == job_id,
        Job.hr_id == current_user.id
    ).first()

    if not job:
        return {"message": "Job not found"}

    job.title = job_data.title
    job.description = job_data.description
    job.skills = job_data.skills
    job.location = job_data.location
    job.salary = job_data.salary

    db.commit()

    return {"message": "Job updated successfully"}

# //Desactiver offre 
@router.put("/jobs/{job_id}/close")
def close_job(
    job_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    job = db.query(Job).filter(
        Job.id == job_id,
        Job.hr_id == current_user.id
    ).first()

    if not job:
        return {"message": "Job not found"}

    job.is_active = False

    db.commit()

    return {"message": "Job closed successfully"}

# //Supprimer Offre
@router.delete("/jobs/{job_id}")
def delete_job(
    job_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    job = db.query(Job).filter(
        Job.id == job_id,
        Job.hr_id == current_user.id
    ).first()

    if not job:
        return {"message": "Job not found"}

    db.delete(job)

    db.commit()

    return {"message": "Job deleted successfully"}


class JobCreate(BaseModel):

    title: str
    description: str
    skills: str
    location: str
    salary: str
# GET ALL CANDIDATES
@router.get("/candidates")
def get_candidates(db: Session = Depends(get_db)):

    candidates = db.query(User).filter(
        User.role == "candidate"
    ).all()

    results = []

    for user in candidates:

       results.append({
    "id": user.id,
    "name": f"{user.first_name} {user.last_name}",
    "email": user.email,

    "skills": user.skills.split(",") if user.skills else [],
    "skills_count": len(user.skills.split(",")) if user.skills else 0,

    "cv_path": user.cv_path,
    "profile_title": user.profile_title,
    "education_level": user.education_level,
    "location": user.location
})

    return {
        "candidates": results
    }

@router.get("/dashboard")
def hr_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    published_jobs = db.query(Job).filter(
        Job.hr_id == current_user.id
    ).count()

    applications = db.query(Application).join(
        Job,
        Application.job_id == Job.id
    ).filter(
        Job.hr_id == current_user.id
    ).count()

    candidates = db.query(User).filter(
        User.role == "candidate"
    ).count()

    ai_matches = db.query(Application).filter(
        Application.ai_score >= 70
    ).count()

    return {

        "published_jobs": published_jobs,

        "applications": applications,

        "candidates": candidates,

        "ai_matches": ai_matches

    }

@router.post("/jobs")
def create_job(

    job: JobCreate,

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):

    if current_user.role != "hr":

        raise HTTPException(

            status_code=403,

            detail="Only HR can publish jobs."

        )

    new_job = Job(

        title=job.title,

        description=job.description,

        company=current_user.company_name,

        skills=job.skills,

        location=job.location,

        salary=job.salary,

        hr_id=current_user.id,

        job_type="internal",

        source="JobRadar",

        is_active=True

    )

    db.add(new_job)

    db.commit()

    db.refresh(new_job)

    job_text = f"""
    {new_job.title}

    {new_job.description}

    {new_job.skills}
    """

    embedding = get_embedding(job_text)

    store_job(

        str(new_job.id),

        job_text,

        embedding

    )

    return {

        "message": "Job created successfully",

        "job_id": new_job.id

    }
@router.get("/jobs")
def my_jobs(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    jobs = (
        db.query(Job)
        .filter(Job.hr_id == current_user.id)
        .order_by(Job.id.desc())
        .all()
    )

    return jobs

@router.get("/jobs/{job_id}/applications")
def get_job_applications(
    job_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    # Vérifier que l'offre appartient au RH connecté
    job = db.query(Job).filter(
        Job.id == job_id,
        Job.hr_id == current_user.id
    ).first()

    if not job:
        raise HTTPException(status_code=404, detail="Job not found")

    applications = db.query(Application).filter(
        Application.job_id == job_id
    ).all()

    results = []

    for app in applications:

        candidate = db.query(User).filter(
            User.id == app.candidate_id
        ).first()

        if not candidate:
            continue

        cv_text = f"""
        {candidate.profile_title or ""}
        {candidate.skills or ""}
        """

        job_text = f"""
        {job.title}
        {job.description}
        {job.skills or ""}
        """

        analysis = analyze_match(cv_text, job_text)

        reasoning = ""

        if isinstance(analysis, dict):

            reasoning = analysis.get(
                "reasoning",
                "No explanation."
            )

        else:

            reasoning = str(analysis)

        results.append({

            "candidate_id": candidate.id,

            "candidate_name":
                f"{candidate.first_name} {candidate.last_name}",

            "email": candidate.email,

            "ai_score": app.ai_score if app.ai_score is not None else 0,

            "reasoning": reasoning,

            "status": app.status

        })

    return results