from fastapi import APIRouter

from app.services.remoteok_api import fetch_remote_jobs

router = APIRouter(
    prefix="/jobs-api",
    tags=["Jobs API"]
)


@router.get("/fetch")
def fetch_jobs():

    return fetch_remote_jobs()