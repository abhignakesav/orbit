from fastapi import APIRouter, HTTPException, Depends
from app.routes.auth import get_current_user
from app.services.career_path_service import CareerPathService
from pydantic import BaseModel
from typing import List

router = APIRouter(prefix="/api/career-path", tags=["Career Path"])
career_path_service = CareerPathService()

class GenerateCareerPathRequest(BaseModel):
    target_role: str
    current_skills: List[str] = []
    experience_level: str = "Entry"

@router.post("/generate")
async def generate_career_path(
    request: GenerateCareerPathRequest,
    current_user: dict = Depends(get_current_user)
):
    """Generate a complete career path for a target role"""
    try:
        result = career_path_service.generate_career_path(
            target_role=request.target_role,
            current_skills=request.current_skills,
            experience_level=request.experience_level
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
