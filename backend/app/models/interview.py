from pydantic import BaseModel, Field
from typing import Optional, List, Dict
from datetime import datetime
from bson import ObjectId

class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(cls, field_schema):
        field_schema.update(type="string")

class InterviewQuestion(BaseModel):
    question: str
    type: str  # technical, behavioral, situational
    difficulty: str  # easy, medium, hard
    expected_keywords: Optional[List[str]] = []

class InterviewAnswer(BaseModel):
    question: str
    user_answer: str
    score: float
    feedback: str
    expected_keywords: List[str]
    matched_keywords: List[str]

class InterviewSession(BaseModel):
    role: str
    difficulty: str  # easy, medium, hard
    questions: List[InterviewQuestion]

class InterviewInDB(BaseModel):
    id: Optional[PyObjectId] = Field(default_factory=PyObjectId, alias="_id")
    user_id: str
    role: str
    difficulty: str
    questions: List[Dict]
    answers: List[Dict]
    overall_score: float
    created_at: datetime = Field(default_factory=datetime.utcnow)
    completed: bool = False

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class CareerTwin(BaseModel):
    profile_name: str
    similarity_score: float
    required_skills: List[str]
    missing_skills: List[str]
    roadmap: List[Dict]
