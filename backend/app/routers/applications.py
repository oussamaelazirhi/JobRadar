from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import SessionLocal
from app.core.dependencies import get_current_user

from app.models.user import User
from app.models.job import Job
from app.models.application import Application

router = APIRouter(
    prefix="/applications",
    tags=["Applications"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/apply/{job_id}")
def apply_job(
    job_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    # Vérifier que c'est un candidat
    if current_user.role != "candidate":
        raise HTTPException(
            status_code=403,
            detail="Only candidates can apply."
        )

    # Vérifier que l'offre existe
    job = db.query(Job).filter(Job.id == job_id).first()

    if not job:
        raise HTTPException(
            status_code=404,
            detail="Job not found."
        )

    # Vérifier qu'il n'a pas déjà postulé
    existing = db.query(Application).filter(
        Application.candidate_id == current_user.id,
        Application.job_id == job.id
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="You already applied for this job."
        )

    # Temporairement (on branchera le vrai Matching IA juste après)
    ai_score = 85.0

    application = Application(
        candidate_id=current_user.id,
        job_id=job.id,
        status="Applied",
        ai_score=ai_score
    )

    db.add(application)
    db.commit()
    db.refresh(application)

    return {
        "message": "Application submitted successfully.",
        "application_id": application.id,
        "ai_score": ai_score
    }
@router.get("/my")
def my_applications(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    applications = (
        db.query(Application)
        .filter(Application.candidate_id == current_user.id)
        .all()
    )

    result = []

    for app in applications:

        job = db.query(Job).filter(Job.id == app.job_id).first()

        result.append({

            "id": app.id,
            "job_title": job.title if job else "Unknown",
            "company": job.company if job else "",
            "location": job.location if job else "",
            "status": app.status,
            "ai_score": app.ai_score,
            "created_at": app.created_at

        })

    return result