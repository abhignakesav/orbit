from app.models.interview import InterviewSession, InterviewInDB
from app.database import get_interviews_collection
from .gemini_service import GeminiService
from bson import ObjectId
from datetime import datetime
from typing import List, Dict

class InterviewService:
    def __init__(self):
        self.gemini_service = GeminiService()

    async def start_interview(
        self,
        user_id: str,
        role: str,
        difficulty: str = "medium",
        num_questions: int = 5
    ) -> dict:
        """Start a new mock interview session"""
        # Generate dynamic questions
        questions = self.gemini_service.generate_interview_questions(
            role=role,
            difficulty=difficulty,
            num_questions=num_questions,
            user_id=user_id
        )

        # Save to database
        interviews_collection = get_interviews_collection()

        interview_doc = {
            "user_id": user_id,
            "role": role,
            "difficulty": difficulty,
            "questions": questions,
            "answers": [],
            "overall_score": 0.0,
            "created_at": datetime.utcnow(),
            "completed": False
        }

        result = await interviews_collection.insert_one(interview_doc)

        return {
            "interview_id": str(result.inserted_id),
            "questions": questions,
            "total_questions": len(questions)
        }

    async def submit_answer(
        self,
        interview_id: str,
        question_index: int,
        user_answer: str
    ) -> dict:
        """Submit and evaluate an answer"""
        interviews_collection = get_interviews_collection()

        # Get interview
        interview = await interviews_collection.find_one({"_id": ObjectId(interview_id)})
        if not interview:
            raise ValueError("Interview not found")

        # Get question
        if question_index >= len(interview["questions"]):
            raise ValueError("Invalid question index")

        question_data = interview["questions"][question_index]

        # Evaluate answer
        evaluation = self.gemini_service.evaluate_interview_answer(
            question=question_data["question"],
            user_answer=user_answer,
            expected_keywords=question_data.get("expected_keywords", []),
            difficulty=interview["difficulty"]
        )

        # Store answer
        answer_record = {
            "question": question_data["question"],
            "user_answer": user_answer,
            "score": evaluation["score"],
            "feedback": evaluation["feedback"],
            "matched_keywords": evaluation.get("matched_keywords", []),
            "strengths": evaluation.get("strengths", []),
            "improvements": evaluation.get("improvements", [])
        }

        # Update interview
        await interviews_collection.update_one(
            {"_id": ObjectId(interview_id)},
            {
                "$push": {"answers": answer_record}
            }
        )

        return {
            "evaluation": evaluation,
            "question_index": question_index,
            "total_questions": len(interview["questions"])
        }

    async def complete_interview(self, interview_id: str) -> dict:
        """Complete interview and calculate overall score"""
        interviews_collection = get_interviews_collection()

        # Get interview
        interview = await interviews_collection.find_one({"_id": ObjectId(interview_id)})
        if not interview:
            raise ValueError("Interview not found")

        # Calculate overall score
        answers = interview.get("answers", [])
        if not answers:
            raise ValueError("No answers submitted")

        total_score = sum(answer["score"] for answer in answers)
        overall_score = total_score / len(answers)

        # Update interview
        await interviews_collection.update_one(
            {"_id": ObjectId(interview_id)},
            {
                "$set": {
                    "overall_score": overall_score,
                    "completed": True
                }
            }
        )

        # Generate summary
        summary = self._generate_summary(answers, overall_score)

        return {
            "interview_id": interview_id,
            "overall_score": round(overall_score, 2),
            "total_questions": len(interview["questions"]),
            "answered_questions": len(answers),
            "summary": summary,
            "answers": answers
        }

    async def get_user_interviews(self, user_id: str) -> List[dict]:
        """Get all interviews for a user"""
        interviews_collection = get_interviews_collection()

        interviews = await interviews_collection.find(
            {"user_id": user_id}
        ).sort("created_at", -1).to_list(length=100)

        for interview in interviews:
            interview["id"] = str(interview["_id"])
            del interview["_id"]

        return interviews

    async def get_interview_by_id(self, interview_id: str) -> dict:
        """Get interview by ID"""
        interviews_collection = get_interviews_collection()

        interview = await interviews_collection.find_one({"_id": ObjectId(interview_id)})
        if not interview:
            raise ValueError("Interview not found")

        interview["id"] = str(interview["_id"])
        del interview["_id"]

        return interview

    def _generate_summary(self, answers: List[dict], overall_score: float) -> dict:
        """Generate interview summary"""
        # Calculate statistics
        scores = [answer["score"] for answer in answers]
        avg_score = sum(scores) / len(scores) if scores else 0

        # Determine performance level
        if overall_score >= 80:
            performance = "Excellent"
        elif overall_score >= 60:
            performance = "Good"
        elif overall_score >= 40:
            performance = "Average"
        else:
            performance = "Needs Improvement"

        # Collect all strengths and improvements
        all_strengths = []
        all_improvements = []

        for answer in answers:
            all_strengths.extend(answer.get("strengths", []))
            all_improvements.extend(answer.get("improvements", []))

        # Get unique items
        unique_strengths = list(set(all_strengths))[:5]
        unique_improvements = list(set(all_improvements))[:5]

        return {
            "performance_level": performance,
            "average_score": round(avg_score, 2),
            "highest_score": round(max(scores), 2) if scores else 0,
            "lowest_score": round(min(scores), 2) if scores else 0,
            "key_strengths": unique_strengths,
            "areas_to_improve": unique_improvements
        }
