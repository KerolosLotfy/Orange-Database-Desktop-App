
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db.init_db import initialize_database

app = FastAPI(
    title="Orange Database API",
    description="Central API for Orange Database Desktop App",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup():
    initialize_database()


@app.get("/")
def root():
    return {
        "application": "Orange Database API",
        "status": "running",
    }


@app.get("/api/v1/health")
def health_check():
    return {
        "status": "healthy",
        "database": "connected",
    }
