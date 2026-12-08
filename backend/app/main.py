from fastapi import FastAPI
from app.core.database import engine, Base
from app.models import User, Job, Application
from app.routers import auth
from fastapi.openapi.utils import get_openapi
from app.routers import cv
from app.routers import jobs
from app.routers import pipeline
from app.models.job import Job
from app.routers import jobs_api
from app.routers import auto_matching
from app.routers import ai_agent
from fastapi.middleware.cors import CORSMiddleware
from app.routers import hr
from app.routers import candidate
from app.routers import coach
from app.routers import applications
from fastapi import FastAPI

from app.services.scheduler import start_scheduler



app = FastAPI()

@app.on_event("startup")
def startup():

    start_scheduler()




app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # en dev uniquement
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth.router)

# créer tables automatiquement
Base.metadata.create_all(bind=engine)

@app.get("/")
def home():
    return {"message": "JobRadar running"}

def custom_openapi():
    if app.openapi_schema:
        return app.openapi_schema

    openapi_schema = get_openapi(
        title="JobRadar API",
        version="1.0.0",
        description="JobRadar API",
        routes=app.routes,
    )

    app.openapi_schema = openapi_schema
    return app.openapi_schema

app.openapi = custom_openapi

app.include_router(cv.router)
app.include_router(jobs.router)
app.include_router(pipeline.router)
app.include_router(jobs_api.router)
app.include_router(auto_matching.router)
app.include_router(ai_agent.router)
app.include_router(hr.router)
app.include_router(candidate.router)
app.include_router(coach.router)
app.include_router(applications.router)




