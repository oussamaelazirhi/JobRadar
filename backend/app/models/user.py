from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from app.core.database import Base
from sqlalchemy.orm import relationship

class User(Base):

    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)

    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)

    email = Column(String, unique=True, index=True, nullable=False)

    password = Column(String, nullable=False)

    role = Column(String, nullable=False)

    company_name = Column(String, nullable=True)

    education_level = Column(String, nullable=True)

    profile_title = Column(String, nullable=True)

    location = Column(String, nullable=True)

    cv_path = Column(String, nullable=True)

    skills = Column(String, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)

    applications = relationship(
    "Application",
    back_populates="candidate"
)