import os
import io
import pdfplumber

from fastapi import APIRouter, UploadFile, File, Depends
from sqlalchemy.orm import Session

from app.core.dependencies import get_current_user, get_db
from app.models.user import User

from app.services.embedding import get_embedding
from app.services.vector_db import store_cv
from app.services.skill_extractor import extract_skills

router = APIRouter(
    prefix="/cv",
    tags=["CV"]
)

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)


@router.post("/upload")
async def upload_cv(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):

    try:

        # -------------------------
        # Save PDF
        # -------------------------

        filename = f"{current_user.id}_{file.filename}"

        filepath = os.path.join(
            UPLOAD_FOLDER,
            filename
        )

        contents = await file.read()

        with open(filepath, "wb") as f:
            f.write(contents)

        # -------------------------
        # Extract text
        # -------------------------

        text = ""

        with pdfplumber.open(io.BytesIO(contents)) as pdf:

            for page in pdf.pages:

                page_text = page.extract_text()

                if page_text:

                    text += page_text + "\n"

        # -------------------------
        # Embedding
        # -------------------------

        embedding = get_embedding(text)

        store_cv(
            user_id=current_user.id,
            text=text,
            embedding=embedding
        )

        # -------------------------
        # Skills extraction
        # -------------------------

        skills = extract_skills(text)

        # -------------------------
        # Update user in PostgreSQL
        # -------------------------

        user = db.query(User).filter(
            User.id == current_user.id
        ).first()

        if user is None:

            return {
                "error": "User not found."
            }

        user.cv_path = filepath
        user.skills = skills

        db.commit()

        db.refresh(user)

        print("========== CV SAVED ==========")
        print("User ID :", user.id)
        print("CV :", user.cv_path)
        print("Skills :", user.skills)
        print("==============================")

        # -------------------------
        # Response
        # -------------------------

        return {

            "message": "CV uploaded successfully",

            "user_id": user.id,

            "cv_path": user.cv_path,

            "skills": user.skills,

            "embedding_dimension": len(embedding)

        }

    except Exception as e:

        db.rollback()

        print("UPLOAD ERROR :", str(e))

        return {

            "error": str(e)

        }