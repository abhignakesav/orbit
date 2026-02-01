from fastapi import APIRouter, HTTPException, Depends
from app.routes.auth import get_current_user
from app.services.career_twin_service import CareerTwinService
from pydantic import BaseModel
from typing import List

router = APIRouter(prefix="/api/career-twin", tags=["Career Twin"])
career_twin_service = CareerTwinService()

class FindCareerTwinRequest(BaseModel):
    skills: List[str]
    interests: List[str]
    education: str = ""

@router.post("/find")
async def find_career_twin(
    request: FindCareerTwinRequest,
    current_user: dict = Depends(get_current_user)
):
    """Find career twin match"""
    try:
        result = career_twin_service.find_career_twin(
            user_skills=request.skills,
            user_interests=request.interests,
            user_education=request.education
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/find-top-matches")
async def find_top_matches(
    request: FindCareerTwinRequest,
    top_n: int = 3,
    current_user: dict = Depends(get_current_user)
):
    """Find top N career matches"""
    try:
        matches = career_twin_service.find_top_career_matches(
            user_skills=request.skills,
            user_interests=request.interests,
            top_n=top_n
        )
        return {"matches": matches}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/find-from-profile")
async def find_from_profile(current_user: dict = Depends(get_current_user)):
    """Find career twin based on user profile"""
    try:
        skills = current_user.get("skills", [])
        interests = current_user.get("areas_of_interest", [])

        if not skills and not interests:
            raise HTTPException(
                status_code=400,
                detail="Please update your profile with skills and interests first"
            )

        result = career_twin_service.find_career_twin(
            user_skills=skills,
            user_interests=interests,
            user_education=""
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
