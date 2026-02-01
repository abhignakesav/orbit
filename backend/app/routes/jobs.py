from fastapi import APIRouter, HTTPException, Depends, File, UploadFile, Form
from app.routes.auth import get_current_user
from app.database import get_jobs_collection, get_applications_collection, get_resumes_collection
from bson import ObjectId
from datetime import datetime
from typing import Optional
import PyPDF2
import io
import docx

router = APIRouter(prefix="/api/jobs", tags=["Jobs"])

@router.get("/")
async def get_all_jobs(
    skip: int = 0,
    limit: int = 20,
    current_user: dict = Depends(get_current_user)
):
    """Get all active job postings"""
    try:
        jobs_collection = get_jobs_collection()

        jobs = await jobs_collection.find(
            {"status": "active"}
        ).sort("posted_at", -1).skip(skip).limit(limit).to_list(length=limit)

        for job in jobs:
            job["id"] = str(job["_id"])
            del job["_id"]

        return {"jobs": jobs, "count": len(jobs)}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/{job_id}")
async def get_job(
    job_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get job details"""
    try:
        jobs_collection = get_jobs_collection()

        job = await jobs_collection.find_one({"_id": ObjectId(job_id)})
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")

        job["id"] = str(job["_id"])
        del job["_id"]

        return job

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/{job_id}/apply")
async def apply_to_job(
    job_id: str,
    resume_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Apply to a job with resume"""
    try:
        jobs_collection = get_jobs_collection()
        applications_collection = get_applications_collection()
        resumes_collection = get_resumes_collection()
        from app.database import get_users_collection
        users_collection = get_users_collection()

        # Verify job exists
        job = await jobs_collection.find_one({"_id": ObjectId(job_id)})
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")

        if job["status"] != "active":
            raise HTTPException(status_code=400, detail="Job is not active")

        # Verify resume ownership
        resume = await resumes_collection.find_one({"_id": ObjectId(resume_id)})
        if not resume or resume["user_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Resume not found or access denied")

        # Check if already applied
        existing_application = await applications_collection.find_one({
            "job_id": job_id,
            "user_id": current_user["id"]
        })

        if existing_application:
            raise HTTPException(status_code=400, detail="Already applied to this job")

        # Get ATS score from resume
        ats_score = 0
        if resume.get("analysis_result"):
            ats_score = resume["analysis_result"].get("ats_score", 0)

        # Get applicant skills from resume
        applicant_skills = []
        if resume.get("analysis_result"):
            applicant_skills = resume["analysis_result"].get("extracted_skills", [])
        elif resume.get("resume_data"):
            applicant_skills = resume["resume_data"].get("skills", [])

        # Create application with email and profile data
        application = {
            "job_id": job_id,
            "user_id": current_user["id"],
            "applicant_email": current_user["email"],
            "applicant_name": current_user["full_name"],
            "resume_id": resume_id,
            "ats_score": ats_score,
            "skills": applicant_skills,
            "status": "pending",
            "applied_at": datetime.utcnow()
        }

        result = await applications_collection.insert_one(application)

        # Update job applicant count
        await jobs_collection.update_one(
            {"_id": ObjectId(job_id)},
            {"$inc": {"applicants_count": 1}}
        )

        return {
            "application_id": str(result.inserted_id),
            "message": "Application submitted successfully"
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/{job_id}/apply-with-upload")
async def apply_with_resume_upload(
    job_id: str,
    file: Optional[UploadFile] = File(None),
    resume_id: Optional[str] = Form(None),
    current_user: dict = Depends(get_current_user)
):
    """Apply to a job with resume upload or existing resume"""
    try:
        jobs_collection = get_jobs_collection()
        applications_collection = get_applications_collection()
        resumes_collection = get_resumes_collection()

        # Verify job exists
        job = await jobs_collection.find_one({"_id": ObjectId(job_id)})
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")

        if job["status"] != "active":
            raise HTTPException(status_code=400, detail="Job is not active")

        # Check if already applied
        existing_application = await applications_collection.find_one({
            "job_id": job_id,
            "user_id": current_user["id"]
        })

        if existing_application:
            raise HTTPException(status_code=400, detail="Already applied to this job")

        # Handle resume - either upload new or use existing
        if file:
            # Upload and analyze resume
            from app.services.nlp_service import NLPService
            from app.services.ats_scorer import ATSScorer

            nlp_service = NLPService()
            ats_scorer = ATSScorer()

            # Read file content
            content = await file.read()

            # Extract text from file
            text = ""
            if file.filename.lower().endswith('.pdf'):
                pdf_reader = PyPDF2.PdfReader(io.BytesIO(content))
                for page in pdf_reader.pages:
                    text += page.extract_text()
            elif file.filename.lower().endswith('.docx'):
                doc = docx.Document(io.BytesIO(content))
                for para in doc.paragraphs:
                    text += para.text + "\n"
            else:
                text = content.decode('utf-8', errors='ignore')

            # Analyze resume
            analysis = nlp_service.analyze_resume(text)
            job_description = f"{job['title']} {job['description']} " + " ".join(job.get('required_skills', []))
            ats_score = ats_scorer.calculate_score(text, job_description)

            # Create resume record
            resume_data = {
                "user_id": current_user["id"],
                "filename": file.filename,
                "file_type": "uploaded",
                "text_content": text,
                "analysis_result": {
                    "ats_score": ats_score,
                    "extracted_skills": analysis.get("skills", []),
                },
                "created_at": datetime.utcnow(),
                "version": 1
            }

            resume_result = await resumes_collection.insert_one(resume_data)
            resume_id = str(resume_result.inserted_id)
            ats_score_value = ats_score
            applicant_skills = analysis.get("skills", [])

        elif resume_id:
            # Use existing resume
            resume = await resumes_collection.find_one({"_id": ObjectId(resume_id)})
            if not resume or resume["user_id"] != current_user["id"]:
                raise HTTPException(status_code=403, detail="Resume not found or access denied")

            # Get ATS score
            ats_score_value = 0
            if resume.get("analysis_result"):
                ats_score_value = resume["analysis_result"].get("ats_score", 0)

            # Get skills
            applicant_skills = []
            if resume.get("analysis_result"):
                applicant_skills = resume["analysis_result"].get("extracted_skills", [])
            elif resume.get("resume_data"):
                applicant_skills = resume["resume_data"].get("skills", [])
        else:
            raise HTTPException(status_code=400, detail="Either file or resume_id must be provided")

        # Create application
        application = {
            "job_id": job_id,
            "user_id": current_user["id"],
            "applicant_email": current_user["email"],
            "applicant_name": current_user["full_name"],
            "resume_id": resume_id,
            "ats_score": ats_score_value,
            "skills": applicant_skills,
            "status": "pending",
            "applied_at": datetime.utcnow()
        }

        result = await applications_collection.insert_one(application)

        # Update job applicant count
        await jobs_collection.update_one(
            {"_id": ObjectId(job_id)},
            {"$inc": {"applicants_count": 1}}
        )

        return {
            "application_id": str(result.inserted_id),
            "message": "Application submitted successfully",
            "ats_score": ats_score_value
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/my/applications")
async def get_my_applications(current_user: dict = Depends(get_current_user)):
    """Get user's job applications with detailed status"""
    try:
        applications_collection = get_applications_collection()
        jobs_collection = get_jobs_collection()

        applications = await applications_collection.find(
            {"user_id": current_user["id"]}
        ).sort("applied_at", -1).to_list(length=100)

        # Enrich with job data
        enriched_applications = []
        for app in applications:
            job = await jobs_collection.find_one({"_id": ObjectId(app["job_id"])})

            enriched_applications.append({
                "application_id": str(app["_id"]),
                "job": {
                    "id": str(job["_id"]) if job else None,
                    "title": job["title"] if job else "Unknown",
                    "company": job["company"] if job else "Unknown",
                    "location": job.get("location", "N/A") if job else "N/A",
                    "job_type": job.get("job_type", "N/A") if job else "N/A",
                },
                "ats_score": app.get("ats_score", 0),
                "status": app.get("status", "pending"),
                "applied_at": app["applied_at"].strftime("%Y-%m-%d %H:%M"),
                "skills": app.get("skills", [])
            })

        return {"applications": enriched_applications}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
