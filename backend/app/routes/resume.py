from fastapi import APIRouter, HTTPException, Depends, UploadFile, File, Form
from app.routes.auth import get_current_user
from app.services.resume_service import ResumeService
from app.services.ats_scorer import ATSScorer
from app.database import get_jobs_collection
from app.models.resume import ResumeData
import os
import shutil

router = APIRouter(prefix="/api/resume", tags=["Resume"])
resume_service = ResumeService()
ats_scorer = ATSScorer()

@router.post("/upload-analyze")
async def upload_and_analyze_resume(
    file: UploadFile = File(...),
    mode: str = Form("standard"),
    current_user: dict = Depends(get_current_user)
):
    """Upload and analyze resume file"""
    try:
        # Validate file type
        if not file.filename.endswith(('.pdf', '.docx')):
            raise HTTPException(status_code=400, detail="Only PDF and DOCX files are supported")

        # Save file
        upload_dir = os.path.join("app", "uploads", "resumes")
        os.makedirs(upload_dir, exist_ok=True)

        file_path = os.path.join(upload_dir, f"{current_user['id']}_{file.filename}")

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Analyze resume
        result = await resume_service.analyze_uploaded_resume(
            file_path=file_path,
            user_id=current_user["id"],
            mode=mode
        )

        return result

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing resume: {str(e)}")

@router.post("/create")
async def create_resume(
    resume_data: ResumeData,
    template: str = "modern",
    current_user: dict = Depends(get_current_user)
):
    """Create resume from form data"""
    try:
        result = await resume_service.create_resume(
            user_id=current_user["id"],
            resume_data=resume_data,
            template=template
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error creating resume: {str(e)}")

@router.get("/my-resumes")
async def get_my_resumes(current_user: dict = Depends(get_current_user)):
    """Get all resumes for current user"""
    try:
        resumes = await resume_service.get_user_resumes(current_user["id"])
        return {"resumes": resumes}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{resume_id}")
async def get_resume(
    resume_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get resume by ID"""
    try:
        resume = await resume_service.get_resume_by_id(resume_id)

        # Check ownership
        if resume["user_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Access denied")

        return resume
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.put("/{resume_id}")
async def update_resume(
    resume_id: str,
    resume_data: ResumeData,
    current_user: dict = Depends(get_current_user)
):
    """Update resume"""
    try:
        # Check ownership
        resume = await resume_service.get_resume_by_id(resume_id)
        if resume["user_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Access denied")

        result = await resume_service.update_resume(resume_id, resume_data)
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/{resume_id}")
async def delete_resume(
    resume_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete resume"""
    try:
        # Check ownership
        resume = await resume_service.get_resume_by_id(resume_id)
        if resume["user_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Access denied")

        result = await resume_service.delete_resume(resume_id)
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/match-jobs/{resume_id}")
async def match_jobs_with_resume(
    resume_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Find matching jobs for a resume"""
    try:
        # Get resume
        resume = await resume_service.get_resume_by_id(resume_id)
        if resume["user_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Access denied")

        # Get resume text
        resume_text = resume.get("raw_text", "")
        if not resume_text and resume.get("resume_data"):
            # Build text from resume data
            data = resume["resume_data"]
            resume_text = f"{data.get('professional_summary', '')} {' '.join(data.get('skills', []))}"

        # Get all active jobs
        jobs_collection = get_jobs_collection()
        jobs = await jobs_collection.find({"status": "active"}).to_list(length=100)

        # Find matching jobs
        matches = ats_scorer.find_matching_jobs(resume_text, jobs)

        return {"matches": matches}

    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
