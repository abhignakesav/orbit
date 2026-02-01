from pydantic import BaseModel, Field
from typing import Optional, List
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

class JobPosting(BaseModel):
    title: str
    company: str
    description: str
    required_skills: List[str]
    experience_level: str  # Entry, Mid, Senior
    location: str
    job_type: str  # Full-time, Part-time, Contract
    salary_range: Optional[str] = None

class JobInDB(BaseModel):
    id: Optional[PyObjectId] = Field(default_factory=PyObjectId, alias="_id")
    recruiter_id: str
    title: str
    company: str
    description: str
    required_skills: List[str]
    experience_level: str
    location: str
    job_type: str
    salary_range: Optional[str] = None
    posted_at: datetime = Field(default_factory=datetime.utcnow)
    status: str = "active"  # active, closed
    applicants_count: int = 0

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class Application(BaseModel):
    job_id: str
    user_id: str
    resume_id: str
    ats_score: float
    status: str = "pending"  # pending, shortlisted, rejected
    applied_at: datetime = Field(default_factory=datetime.utcnow)
