from fastapi import APIRouter, HTTPException, Depends
from app.routes.auth import get_current_user
from app.services.interview_service import InterviewService
from pydantic import BaseModel

router = APIRouter(prefix="/api/interview", tags=["Interview"])
interview_service = InterviewService()

class StartInterviewRequest(BaseModel):
    role: str
    difficulty: str = "medium"
    num_questions: int = 5

class SubmitAnswerRequest(BaseModel):
    question_index: int
    user_answer: str

@router.post("/start")
async def start_interview(
    request: StartInterviewRequest,
    current_user: dict = Depends(get_current_user)
):
    """Start a new mock interview"""
    try:
        result = await interview_service.start_interview(
            user_id=current_user["id"],
            role=request.role,
            difficulty=request.difficulty,
            num_questions=request.num_questions
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/{interview_id}/answer")
async def submit_answer(
    interview_id: str,
    request: SubmitAnswerRequest,
    current_user: dict = Depends(get_current_user)
):
    """Submit an answer to an interview question"""
    try:
        # Verify ownership
        interview = await interview_service.get_interview_by_id(interview_id)
        if interview["user_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Access denied")

        result = await interview_service.submit_answer(
            interview_id=interview_id,
            question_index=request.question_index,
            user_answer=request.user_answer
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/{interview_id}/complete")
async def complete_interview(
    interview_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Complete interview and get final results"""
    try:
        # Verify ownership
        interview = await interview_service.get_interview_by_id(interview_id)
        if interview["user_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Access denied")

        result = await interview_service.complete_interview(interview_id)
        return result
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/my-interviews")
async def get_my_interviews(current_user: dict = Depends(get_current_user)):
    """Get all interviews for current user"""
    try:
        interviews = await interview_service.get_user_interviews(current_user["id"])
        return {"interviews": interviews}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{interview_id}")
async def get_interview(
    interview_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get interview details"""
    try:
        interview = await interview_service.get_interview_by_id(interview_id)

        # Verify ownership
        if interview["user_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Access denied")

        return interview
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
