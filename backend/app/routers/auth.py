from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import SessionLocal
from app.models.user import User
from app.schemas.user import UserCreate
from app.core.security import hash_password
from fastapi import HTTPException
from app.core.security import verify_password
from app.core.jwt import create_access_token
from app.core.dependencies import get_current_user
from app.schemas.login import LoginRequest

router = APIRouter(prefix="/auth", tags=["Auth"])

# dependency DB
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/signup")
def signup(user: UserCreate, db: Session = Depends(get_db)):
    
    hashed_password = hash_password(user.password)

    new_user = User(
    first_name=user.first_name,
    last_name=user.last_name,
    email=user.email,
    password=hashed_password,
    role=user.role,
    company_name=user.company_name,
    education_level=user.education_level,
    location=user.location,
    profile_title=user.profile_title
)
   
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {"message": "User created successfully"}

@router.post("/login")
def login(data: LoginRequest, db: Session = Depends(get_db)):

    user = db.query(User).filter(
        User.email == data.email
    ).first()

    if not user:
        raise HTTPException(
            status_code=400,
            detail="Invalid email"
        )

    if not verify_password(data.password, user.password):
        raise HTTPException(
            status_code=400,
            detail="Invalid password"
        )

    token = create_access_token(
        {"sub": user.email}
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": user.role
    }
@router.get("/me")
def get_me(current_user=Depends(get_current_user)):

    return {

        "id": current_user.id,

        "first_name": current_user.first_name,

        "last_name": current_user.last_name,

        "email": current_user.email,

        "role": current_user.role,

        "company_name": current_user.company_name,

        "profile_title": current_user.profile_title,

        "education_level": current_user.education_level,

        "location": current_user.location,

        "skills": current_user.skills,

        "cv_path": current_user.cv_path

    }