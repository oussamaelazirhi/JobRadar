from fastapi import APIRouter
from pydantic import BaseModel
import ollama

router = APIRouter(
    prefix="/coach",
    tags=["AI Career Coach"]
)

class CoachRequest(BaseModel):
    question: str


@router.post("/chat")
def coach_chat(data: CoachRequest):

    prompt = f"""
You are an AI Career Coach.

Answer professionally.

Question:

{data.question}
"""

    response = ollama.chat(

        model="llama3",

        messages=[

            {

                "role":"user",

                "content":prompt

            }

        ]

    )

    return {

        "answer":response["message"]["content"]

    }