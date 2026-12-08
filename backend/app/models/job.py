from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import Boolean
from sqlalchemy.orm import relationship

from app.core.database import Base


class Job(Base):

    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)

    title = Column(String)

    company = Column(String)

    description = Column(Text)

    source = Column(String)

    # nouvelles colonnes

    company_name = Column(String, nullable=True)

    skills = Column(Text, nullable=True)

    location = Column(String, nullable=True)

    salary = Column(String, nullable=True)

    hr_id = Column(Integer, nullable=True)

    job_type = Column(String, nullable=False, default="external")

    applications = relationship( "Application",back_populates="job")

    apply_url = Column(Text, nullable=True)

    is_active = Column(Boolean, default=True)