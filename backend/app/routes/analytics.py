from fastapi import APIRouter, HTTPException, Depends
from app.routes.auth import get_current_user
from app.database import get_resumes_collection, get_interviews_collection
from datetime import datetime, timedelta
from typing import List

router = APIRouter(prefix="/api/analytics", tags=["Analytics"])

@router.get("/dashboard")
async def get_analytics_dashboard(current_user: dict = Depends(get_current_user)):
    """Get analytics dashboard data"""
    try:
        resumes_collection = get_resumes_collection()
        interviews_collection = get_interviews_collection()

        # Get user's resumes
        resumes = await resumes_collection.find(
            {"user_id": current_user["id"]}
        ).sort("created_at", -1).to_list(length=100)

        # Get user's interviews
        interviews = await interviews_collection.find(
            {"user_id": current_user["id"], "completed": True}
        ).sort("created_at", -1).to_list(length=100)

        # ATS Score Trend
        ats_score_trend = []
        for resume in resumes:
            if resume.get("analysis_result"):
                ats_score_trend.append({
                    "date": resume["created_at"].strftime("%Y-%m-%d"),
                    "score": resume["analysis_result"].get("ats_score", 0)
                })

        # Interview Score Trend
        interview_score_trend = []
        for interview in interviews:
            interview_score_trend.append({
                "date": interview["created_at"].strftime("%Y-%m-%d"),
                "score": interview.get("overall_score", 0),
                "role": interview.get("role", "Unknown")
            })

        # Skill Distribution
        all_skills = []
        for resume in resumes:
            if resume.get("analysis_result"):
                all_skills.extend(resume["analysis_result"].get("extracted_skills", []))

        # Count skill frequency
        skill_counts = {}
        for skill in all_skills:
            skill_counts[skill] = skill_counts.get(skill, 0) + 1

        # Get top skills
        top_skills = sorted(skill_counts.items(), key=lambda x: x[1], reverse=True)[:10]

        skill_distribution = [
            {"skill": skill, "count": count}
            for skill, count in top_skills
        ]

        # Resume History
        resume_history = [
            {
                "id": str(resume["_id"]),
                "created_at": resume["created_at"].strftime("%Y-%m-%d %H:%M"),
                "ats_score": resume.get("analysis_result", {}).get("ats_score", 0) if resume.get("analysis_result") else 0,
                "version": resume.get("version", 1)
            }
            for resume in resumes[:10]
        ]

        # Overall Statistics
        latest_resume = resumes[0] if resumes else None
        latest_ats_score = 0
        if latest_resume and latest_resume.get("analysis_result"):
            latest_ats_score = latest_resume["analysis_result"].get("ats_score", 0)

        avg_interview_score = sum(i.get("overall_score", 0) for i in interviews) / len(interviews) if interviews else 0

        return {
            "overview": {
                "total_resumes": len(resumes),
                "total_interviews": len(interviews),
                "latest_ats_score": round(latest_ats_score, 2),
                "average_interview_score": round(avg_interview_score, 2),
                "total_skills": len(skill_counts)
            },
            "ats_score_trend": ats_score_trend,
            "interview_score_trend": interview_score_trend,
            "skill_distribution": skill_distribution,
            "resume_history": resume_history
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/skill-growth")
async def get_skill_growth(current_user: dict = Depends(get_current_user)):
    """Get skill growth over time"""
    try:
        resumes_collection = get_resumes_collection()

        resumes = await resumes_collection.find(
            {"user_id": current_user["id"]}
        ).sort("created_at", 1).to_list(length=100)

        skill_growth = []
        for resume in resumes:
            if resume.get("analysis_result"):
                skills = resume["analysis_result"].get("extracted_skills", [])
                skill_growth.append({
                    "date": resume["created_at"].strftime("%Y-%m-%d"),
                    "skill_count": len(skills),
                    "skills": skills
                })

        return {"skill_growth": skill_growth}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/interview-performance")
async def get_interview_performance(current_user: dict = Depends(get_current_user)):
    """Get detailed interview performance analytics"""
    try:
        interviews_collection = get_interviews_collection()

        interviews = await interviews_collection.find(
            {"user_id": current_user["id"], "completed": True}
        ).sort("created_at", -1).to_list(length=100)

        # Performance by difficulty
        performance_by_difficulty = {"easy": [], "medium": [], "hard": []}

        for interview in interviews:
            difficulty = interview.get("difficulty", "medium")
            score = interview.get("overall_score", 0)
            if difficulty in performance_by_difficulty:
                performance_by_difficulty[difficulty].append(score)

        # Calculate averages
        difficulty_stats = {}
        for diff, scores in performance_by_difficulty.items():
            if scores:
                difficulty_stats[diff] = {
                    "average": round(sum(scores) / len(scores), 2),
                    "count": len(scores),
                    "highest": round(max(scores), 2),
                    "lowest": round(min(scores), 2)
                }

        # Performance by role
        role_stats = {}
        for interview in interviews:
            role = interview.get("role", "Unknown")
            score = interview.get("overall_score", 0)

            if role not in role_stats:
                role_stats[role] = []
            role_stats[role].append(score)

        role_performance = [
            {
                "role": role,
                "average_score": round(sum(scores) / len(scores), 2),
                "attempts": len(scores)
            }
            for role, scores in role_stats.items()
        ]

        return {
            "difficulty_stats": difficulty_stats,
            "role_performance": role_performance,
            "total_interviews": len(interviews)
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
