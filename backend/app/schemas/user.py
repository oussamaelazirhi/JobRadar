
from pydantic import BaseModel
from typing import Optional



class UserCreate(BaseModel):

    first_name: str
    last_name: str

    email: str
    password: str

    role: str

    company_name: Optional[str] = None

    education_level: Optional[str] = None

    location: Optional[str] = None

    profile_title: Optional[str] = None