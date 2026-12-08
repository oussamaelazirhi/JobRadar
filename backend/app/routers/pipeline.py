from fastapi import APIRouter

from app.services.job_ingestion import run_job_ingestion

router = APIRouter(
    prefix="/pipeline",
    tags=["Pipeline"]
)


@router.get("/run")
def run_pipeline():

    results = run_job_ingestion()

    return {
        "pipeline_results": results
    }