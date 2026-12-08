from fastapi import APIRouter
from pydantic import BaseModel

from app.services.matcher_llm import analyze_match

router = APIRouter(
    prefix="/ai",
    tags=["AI Agent"]
)

class AnalyzeRequest(BaseModel):
    cv_text: str
    job_text: str


@router.post("/analyze")
def analyze(request: AnalyzeRequest):

    result = analyze_match(
        cv_text=request.cv_text,
        job_text=request.job_text
    )

    return {
        "analysis": result
    }