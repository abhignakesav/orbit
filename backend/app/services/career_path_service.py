from .gemini_service import GeminiService
from typing import List, Dict
import json

class CareerPathService:
    def __init__(self):
        self.gemini_service = GeminiService()

    def generate_career_path(
        self,
        target_role: str,
        current_skills: List[str],
        experience_level: str = "Entry"
    ) -> Dict:
        """Generate a complete career path for a target role"""

        if not self.gemini_service.model:
            return self._get_fallback_career_path(target_role)

        prompt = f"""
Create a comprehensive career path guide for someone wanting to become a {target_role}.

Current Skills: {', '.join(current_skills) if current_skills else 'None (Complete Beginner)'}
Experience Level: {experience_level}

Provide a detailed career path in this EXACT JSON format (no markdown):
{{
  "overview": "<2-3 sentence overview of this career path>",
  "time_to_proficiency": "<estimated time like '12-18 months'>",
  "salary_range": {{
    "entry": "<entry level salary range>",
    "mid": "<mid level salary range>",
    "senior": "<senior level salary range>"
  }},
  "learning_path": [
    {{
      "phase": "<phase name like 'Foundation'>",
      "duration": "<time estimate>",
      "skills": ["<skill1>", "<skill2>"],
      "resources": ["<resource1>", "<resource2>"],
      "projects": ["<project1>", "<project2>"],
      "certifications": ["<cert1>", "<cert2>"]
    }}
  ],
  "daily_routine": {{
    "learning": "<hours per day>",
    "practice": "<hours per day>",
    "projects": "<hours per day>"
  }},
  "job_titles_progression": ["<title1>", "<title2>", "<title3>"],
  "companies_to_target": ["<company1>", "<company2>", "<company3>"],
  "networking_tips": ["<tip1>", "<tip2>", "<tip3>"],
  "interview_prep": ["<topic1>", "<topic2>", "<topic3>"],
  "portfolio_projects": [
    {{
      "name": "<project name>",
      "description": "<what to build>",
      "skills_demonstrated": ["<skill1>", "<skill2>"],
      "impact": "<why this matters>"
    }}
  ],
  "success_metrics": ["<metric1>", "<metric2>", "<metric3>"]
}}

Make it specific, actionable, and realistic for {experience_level} level.
"""

        try:
            response = self.gemini_service.model.generate_content(prompt)
            response_text = response.text.strip()

            # Clean markdown if present
            if response_text.startswith('```'):
                response_text = response_text.split('```')[1]
                if response_text.startswith('json'):
                    response_text = response_text[4:]
                response_text = response_text.strip()

            career_path = json.loads(response_text)
            return career_path

        except Exception as e:
            print(f"Error generating career path: {e}")
            return self._get_fallback_career_path(target_role)

    def _get_fallback_career_path(self, role: str) -> Dict:
        """Fallback career path if AI fails"""
        return {
            "overview": f"A structured path to becoming a {role} with focus on practical skills and project experience.",
            "time_to_proficiency": "12-18 months",
            "salary_range": {
                "entry": "$50,000 - $70,000",
                "mid": "$80,000 - $120,000",
                "senior": "$130,000 - $180,000+"
            },
            "learning_path": [
                {
                    "phase": "Foundation",
                    "duration": "3-4 months",
                    "skills": ["Programming basics", "Data structures", "Algorithms"],
                    "resources": ["Online courses", "Documentation", "Books"],
                    "projects": ["Personal projects", "Open source contributions"],
                    "certifications": ["Entry level certifications"]
                },
                {
                    "phase": "Intermediate",
                    "duration": "6-8 months",
                    "skills": ["Advanced concepts", "Frameworks", "Best practices"],
                    "resources": ["Advanced courses", "Industry blogs", "Mentorship"],
                    "projects": ["Full-stack applications", "Portfolio projects"],
                    "certifications": ["Professional certifications"]
                },
                {
                    "phase": "Advanced",
                    "duration": "6-12 months",
                    "skills": ["System design", "Architecture", "Leadership"],
                    "resources": ["Industry conferences", "Advanced books", "Research papers"],
                    "projects": ["Complex applications", "Open source maintenance"],
                    "certifications": ["Senior level certifications"]
                }
            ],
            "daily_routine": {
                "learning": "2-3 hours",
                "practice": "2-3 hours",
                "projects": "1-2 hours"
            },
            "job_titles_progression": [
                f"Junior {role}",
                f"{role}",
                f"Senior {role}",
                f"Lead {role}"
            ],
            "companies_to_target": ["Startups", "Mid-size companies", "Tech giants"],
            "networking_tips": [
                "Join tech communities",
                "Attend meetups and conferences",
                "Build LinkedIn presence",
                "Contribute to open source"
            ],
            "interview_prep": [
                "Data structures and algorithms",
                "System design",
                "Behavioral questions",
                "Technical projects discussion"
            ],
            "portfolio_projects": [
                {
                    "name": "Full-featured application",
                    "description": "Build a complete project showcasing your skills",
                    "skills_demonstrated": ["Frontend", "Backend", "Database", "Deployment"],
                    "impact": "Demonstrates end-to-end development capability"
                }
            ],
            "success_metrics": [
                "Projects completed",
                "Skills mastered",
                "Interview success rate",
                "Job offers received"
            ]
        }
