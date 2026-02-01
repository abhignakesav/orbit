from app.models.resume import ResumeData, ResumeAnalysisResult
from app.database import get_resumes_collection
from app.utils import FileParser, PDFGenerator
from .nlp_service import NLPService
from .ats_scorer import ATSScorer
from .gemini_service import GeminiService
from bson import ObjectId
from datetime import datetime
import os

class ResumeService:
    def __init__(self):
        self.file_parser = FileParser()
        self.nlp_service = NLPService()
        self.ats_scorer = ATSScorer()
        self.gemini_service = GeminiService()

    async def analyze_uploaded_resume(
        self,
        file_path: str,
        user_id: str,
        mode: str = "standard"
    ) -> dict:
        """Analyze uploaded resume file"""
        # Extract text
        raw_text = self.file_parser.extract_text(file_path)
        if not raw_text:
            raise ValueError("Could not extract text from file")

        # Clean text
        cleaned_text = self.nlp_service.clean_text(raw_text)

        # Calculate ATS score
        ats_result = self.ats_scorer.calculate_ats_score(cleaned_text, mode)

        # Get semantic feedback from Gemini (AI mode)
        semantic_feedback = None
        if mode == "ai":
            semantic_feedback = self.gemini_service.analyze_resume_semantic(
                raw_text,
                ats_result['extracted_skills']
            )

        # Save to database
        resumes_collection = get_resumes_collection()

        resume_doc = {
            "user_id": user_id,
            "file_path": file_path,
            "raw_text": raw_text,
            "analysis_result": {
                **ats_result,
                "semantic_feedback": semantic_feedback
            },
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow(),
            "version": 1
        }

        result = await resumes_collection.insert_one(resume_doc)

        return {
            "resume_id": str(result.inserted_id),
            "analysis": {
                **ats_result,
                "semantic_feedback": semantic_feedback
            }
        }

    async def create_resume(
        self,
        user_id: str,
        resume_data: ResumeData,
        template: str = "modern"
    ) -> dict:
        """Create resume from form data"""
        resumes_collection = get_resumes_collection()

        # Convert to dict
        resume_dict = resume_data.dict()

        # Generate PDF
        output_dir = os.path.join("app", "uploads", "generated")
        os.makedirs(output_dir, exist_ok=True)

        output_path = os.path.join(output_dir, f"resume_{user_id}_{datetime.now().timestamp()}.pdf")

        try:
            PDFGenerator.generate_resume(resume_dict, template, output_path)
        except Exception as e:
            print(f"Error generating PDF: {e}")
            output_path = None

        # Save to database
        resume_doc = {
            "user_id": user_id,
            "resume_data": resume_dict,
            "file_path": output_path,
            "template": template,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow(),
            "version": 1
        }

        result = await resumes_collection.insert_one(resume_doc)

        return {
            "resume_id": str(result.inserted_id),
            "file_path": output_path,
            "message": "Resume created successfully"
        }

    async def get_user_resumes(self, user_id: str) -> list:
        """Get all resumes for a user"""
        resumes_collection = get_resumes_collection()

        resumes = await resumes_collection.find(
            {"user_id": user_id}
        ).sort("created_at", -1).to_list(length=100)

        for resume in resumes:
            resume["id"] = str(resume["_id"])
            del resume["_id"]

        return resumes

    async def get_resume_by_id(self, resume_id: str) -> dict:
        """Get resume by ID"""
        resumes_collection = get_resumes_collection()

        resume = await resumes_collection.find_one({"_id": ObjectId(resume_id)})
        if not resume:
            raise ValueError("Resume not found")

        resume["id"] = str(resume["_id"])
        del resume["_id"]

        return resume

    async def update_resume(
        self,
        resume_id: str,
        resume_data: ResumeData
    ) -> dict:
        """Update existing resume"""
        resumes_collection = get_resumes_collection()

        resume_dict = resume_data.dict()

        result = await resumes_collection.update_one(
            {"_id": ObjectId(resume_id)},
            {
                "$set": {
                    "resume_data": resume_dict,
                    "updated_at": datetime.utcnow()
                },
                "$inc": {"version": 1}
            }
        )

        if result.modified_count == 0:
            raise ValueError("Resume not found or no changes made")

        return {"message": "Resume updated successfully"}

    async def delete_resume(self, resume_id: str) -> dict:
        """Delete resume"""
        resumes_collection = get_resumes_collection()

        # Get resume first to delete file
        resume = await resumes_collection.find_one({"_id": ObjectId(resume_id)})
        if resume and resume.get("file_path"):
            try:
                if os.path.exists(resume["file_path"]):
                    os.remove(resume["file_path"])
            except:
                pass

        result = await resumes_collection.delete_one({"_id": ObjectId(resume_id)})

        if result.deleted_count == 0:
            raise ValueError("Resume not found")

        return {"message": "Resume deleted successfully"}
