from fastapi import APIRouter, HTTPException, Depends
from app.routes.auth import get_current_user
from app.database import get_jobs_collection, get_applications_collection, get_resumes_collection
from app.models.job import JobPosting
from pydantic import BaseModel
from bson import ObjectId
from datetime import datetime
from typing import List

router = APIRouter(prefix="/api/recruiter", tags=["Recruiter"])

class ApplicationAction(BaseModel):
    status: str  # shortlisted, rejected

@router.post("/jobs")
async def post_job(
    job_data: JobPosting,
    current_user: dict = Depends(get_current_user)
):
    """Post a new job (recruiter only)"""
    if current_user["role"] != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can post jobs")

    try:
        jobs_collection = get_jobs_collection()

        job_dict = {
            "recruiter_id": current_user["id"],
            "title": job_data.title,
            "company": job_data.company,
            "description": job_data.description,
            "required_skills": job_data.required_skills,
            "experience_level": job_data.experience_level,
            "location": job_data.location,
            "job_type": job_data.job_type,
            "salary_range": job_data.salary_range,
            "posted_at": datetime.utcnow(),
            "status": "active",
            "applicants_count": 0
        }

        result = await jobs_collection.insert_one(job_dict)

        return {
            "job_id": str(result.inserted_id),
            "message": "Job posted successfully"
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/jobs")
async def get_my_jobs(current_user: dict = Depends(get_current_user)):
    """Get all jobs posted by recruiter"""
    if current_user["role"] != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can access this")

    try:
        jobs_collection = get_jobs_collection()

        jobs = await jobs_collection.find(
            {"recruiter_id": current_user["id"]}
        ).sort("posted_at", -1).to_list(length=100)

        for job in jobs:
            job["id"] = str(job["_id"])
            del job["_id"]

        return {"jobs": jobs}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/jobs/{job_id}")
async def get_job_details(
    job_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get job details"""
    if current_user["role"] != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can access this")

    try:
        jobs_collection = get_jobs_collection()

        job = await jobs_collection.find_one({"_id": ObjectId(job_id)})
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")

        # Check ownership
        if job["recruiter_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Access denied")

        job["id"] = str(job["_id"])
        del job["_id"]

        return job

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.put("/jobs/{job_id}")
async def update_job(
    job_id: str,
    job_data: JobPosting,
    current_user: dict = Depends(get_current_user)
):
    """Update job posting"""
    if current_user["role"] != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can update jobs")

    try:
        jobs_collection = get_jobs_collection()

        job = await jobs_collection.find_one({"_id": ObjectId(job_id)})
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")

        if job["recruiter_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Access denied")

        result = await jobs_collection.update_one(
            {"_id": ObjectId(job_id)},
            {
                "$set": {
                    "title": job_data.title,
                    "company": job_data.company,
                    "description": job_data.description,
                    "required_skills": job_data.required_skills,
                    "experience_level": job_data.experience_level,
                    "location": job_data.location,
                    "job_type": job_data.job_type,
                    "salary_range": job_data.salary_range
                }
            }
        )

        return {"message": "Job updated successfully"}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.delete("/jobs/{job_id}")
async def delete_job(
    job_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Delete job posting"""
    if current_user["role"] != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can delete jobs")

    try:
        jobs_collection = get_jobs_collection()

        job = await jobs_collection.find_one({"_id": ObjectId(job_id)})
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")

        if job["recruiter_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Access denied")

        # Mark as closed instead of deleting
        await jobs_collection.update_one(
            {"_id": ObjectId(job_id)},
            {"$set": {"status": "closed"}}
        )

        return {"message": "Job closed successfully"}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/jobs/{job_id}/applicants")
async def get_job_applicants(
    job_id: str,
    current_user: dict = Depends(get_current_user)
):
    """Get applicants for a job with full profile details"""
    if current_user["role"] != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can view applicants")

    try:
        jobs_collection = get_jobs_collection()
        applications_collection = get_applications_collection()
        resumes_collection = get_resumes_collection()

        # Verify job ownership
        job = await jobs_collection.find_one({"_id": ObjectId(job_id)})
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")

        if job["recruiter_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Access denied")

        # Get applications
        applications = await applications_collection.find(
            {"job_id": job_id}
        ).sort("applied_at", -1).to_list(length=100)

        # Enrich with resume and profile data
        applicants = []
        for app in applications:
            resume = await resumes_collection.find_one({"_id": ObjectId(app["resume_id"])})

            # Get resume data
            resume_data = None
            if resume:
                resume_data = resume.get("resume_data")

            applicant_profile = {
                "application_id": str(app["_id"]),
                "user_id": app["user_id"],
                "applicant_name": app.get("applicant_name", "N/A"),
                "applicant_email": app.get("applicant_email", "N/A"),
                "ats_score": app["ats_score"],
                "status": app["status"],
                "applied_at": app["applied_at"].strftime("%Y-%m-%d %H:%M"),
                "skills": app.get("skills", []),
                "resume": {
                    "id": str(resume["_id"]) if resume else None,
                    "personal_info": resume_data.get("personal_info", {}) if resume_data else {},
                    "professional_summary": resume_data.get("professional_summary", "") if resume_data else "",
                    "education": resume_data.get("education", []) if resume_data else [],
                    "experience": resume_data.get("experience", []) if resume_data else [],
                    "projects": resume_data.get("projects", []) if resume_data else [],
                    "extracted_skills": resume.get("analysis_result", {}).get("extracted_skills", []) if resume else []
                } if resume else None
            }

            applicants.append(applicant_profile)

        # Sort by ATS score
        applicants.sort(key=lambda x: x["ats_score"], reverse=True)

        return {
            "job_id": job_id,
            "job_title": job["title"],
            "job_company": job["company"],
            "total_applicants": len(applicants),
            "applicants": applicants,
            "status_breakdown": {
                "pending": len([a for a in applicants if a["status"] == "pending"]),
                "shortlisted": len([a for a in applicants if a["status"] == "shortlisted"]),
                "rejected": len([a for a in applicants if a["status"] == "rejected"])
            }
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.put("/applications/{application_id}")
async def update_application_status(
    application_id: str,
    action: ApplicationAction,
    current_user: dict = Depends(get_current_user)
):
    """Update application status (shortlist/reject)"""
    if current_user["role"] != "recruiter":
        raise HTTPException(status_code=403, detail="Only recruiters can update applications")

    try:
        applications_collection = get_applications_collection()
        jobs_collection = get_jobs_collection()

        # Get application
        application = await applications_collection.find_one({"_id": ObjectId(application_id)})
        if not application:
            raise HTTPException(status_code=404, detail="Application not found")

        # Verify job ownership
        job = await jobs_collection.find_one({"_id": ObjectId(application["job_id"])})
        if not job or job["recruiter_id"] != current_user["id"]:
            raise HTTPException(status_code=403, detail="Access denied")

        # Update status
        await applications_collection.update_one(
            {"_id": ObjectId(application_id)},
            {"$set": {"status": action.status}}
        )

        return {"message": f"Application {action.status}"}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
