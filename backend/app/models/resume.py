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

class Education(BaseModel):
    institution: str
    degree: str
    field: str
    start_date: str
    end_date: str
    gpa: Optional[str] = None

class Experience(BaseModel):
    company: str
    position: str
    start_date: str
    end_date: str
    description: List[str]
    current: bool = False

class Project(BaseModel):
    name: str
    description: str
    technologies: List[str]
    link: Optional[str] = None

class ResumeData(BaseModel):
    personal_info: Dict[str, str]
    professional_summary: str
    education: List[Education]
    experience: List[Experience]
    skills: List[str]
    projects: List[Project]
    certifications: Optional[List[str]] = []
    areas_of_interest: List[str] = []

class ResumeAnalysisResult(BaseModel):
    ats_score: float
    keyword_match_score: float
    format_score: float
    section_completeness: Dict[str, bool]
    extracted_skills: List[str]
    missing_skills: List[str]
    weak_sections: List[str]
    keyword_gaps: List[str]
    suggestions: List[str]
    semantic_feedback: Optional[str] = None

class ResumeInDB(BaseModel):
    id: Optional[PyObjectId] = Field(default_factory=PyObjectId, alias="_id")
    user_id: str
    resume_data: Optional[ResumeData] = None
    file_path: Optional[str] = None
    raw_text: Optional[str] = None
    analysis_result: Optional[ResumeAnalysisResult] = None
    template: str = "modern"  # modern, classic, professional, creative
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    version: int = 1

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}

class JobMatch(BaseModel):
    job_id: str
    job_title: str
    company: str
    match_score: float
    matched_skills: List[str]
    missing_skills: List[str]
