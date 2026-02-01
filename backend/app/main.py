from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
import os

from app.config import settings
from app.database import connect_to_mongo, close_mongo_connection
from app.routes import (
    auth_router,
    resume_router,
    interview_router,
    career_twin_router,
    analytics_router,
    recruiter_router,
    jobs_router
)
from app.routes.career_path import router as career_path_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("Starting ORBIT API...")
    await connect_to_mongo()

    # Create upload directories
    os.makedirs("app/uploads/resumes", exist_ok=True)
    os.makedirs("app/uploads/generated", exist_ok=True)

    yield

    # Shutdown
    print("Shutting down ORBIT API...")
    await close_mongo_connection()

# Create FastAPI app
app = FastAPI(
    title="ORBIT API",
    description="Optimized Resume Builder with Intelligent Talent Insights",
    version="1.0.0",
    lifespan=lifespan
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router)
app.include_router(resume_router)
app.include_router(interview_router)
app.include_router(career_twin_router)
app.include_router(analytics_router)
app.include_router(recruiter_router)
app.include_router(jobs_router)
app.include_router(career_path_router)

# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "Welcome to ORBIT API",
        "version": "1.0.0",
        "docs": "/docs"
    }

# Health check
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "ORBIT API"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host="0.0.0.0",
        port=settings.BACKEND_PORT,
        reload=True
    )
