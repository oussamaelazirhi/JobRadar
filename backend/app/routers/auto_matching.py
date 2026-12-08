from fastapi import APIRouter

from app.services.auto_matching import match_all_jobs

router = APIRouter(
    prefix="/auto-matching",
    tags=["Auto Matching"]
)


@router.get("/run")
def run_auto_matching():

    return {
        "results": match_all_jobs()
    }