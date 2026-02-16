import google.generativeai as genai
from typing import List, Dict, Optional
from app.config import settings
import json
import hashlib
from datetime import datetime

class GeminiService:
    def __init__(self):
        if settings.GEMINI_API_KEY:
            genai.configure(api_key=settings.GEMINI_API_KEY)
            # Use Gemini 2.5 Flash model (latest and available)
            self.model = genai.GenerativeModel('gemini-2.5-flash')
            print("[OK] Gemini AI configured successfully with gemini-2.5-flash model")
        else:
            self.model = None
            print("Warning: GEMINI_API_KEY not set")

        # Store generated questions to avoid repeats (session-based)
        self.question_history = {}

    def analyze_resume_semantic(self, resume_text: str, extracted_skills: List[str]) -> str:
        """Provide semantic analysis of resume quality using Gemini"""
        if not self.model:
            return "Gemini API not configured. Please add GEMINI_API_KEY to your .env file."

        prompt = f"""
You are an expert resume reviewer and career coach. Analyze the following resume and provide detailed, constructive feedback.

Resume Text:
{resume_text}

Extracted Skills: {', '.join(extracted_skills)}

Please provide:
1. Overall assessment of resume quality (2-3 sentences)
2. Strength analysis: What are the strongest aspects?
3. Experience quality: How well are experiences described?
4. Impact and achievements: Are accomplishments quantified and impactful?
5. Areas for improvement (specific and actionable)
6. Professional tone and clarity assessment

Keep your response concise, professional, and actionable. Focus on helping the candidate improve their resume.
"""

        try:
            response = self.model.generate_content(prompt)
            return response.text
        except Exception as e:
            return f"Error analyzing resume: {str(e)}"

    def generate_interview_questions(
        self,
        role: str,
        difficulty: str,
        num_questions: int = 5,
        user_id: str = None
    ) -> List[Dict]:
        """Generate dynamic, non-repeated interview questions using Gemini"""
        if not self.model:
            return self._get_fallback_questions(role, difficulty, num_questions)

        # Create unique key for this session
        session_key = hashlib.md5(f"{user_id}_{role}_{datetime.now().date()}".encode()).hexdigest()

        # Get previous questions for this session
        previous_questions = self.question_history.get(session_key, [])
        avoid_questions = "\n".join(previous_questions) if previous_questions else "None"

        prompt = f"""
Generate {num_questions} unique interview questions for a {role} position.

Difficulty Level: {difficulty}

Requirements:
1. Mix of question types:
   - {num_questions // 3 + 1} Technical questions
   - {num_questions // 3} Behavioral questions
   - {num_questions // 3} Situational questions

2. Questions should be:
   - Role-specific and relevant to {role}
   - At {difficulty} difficulty level
   - Practical and commonly asked in real interviews
   - Clear and concise

3. IMPORTANT: Do NOT generate any of these previously asked questions:
{avoid_questions}

4. For each question, also provide 3-5 expected keywords that a good answer should contain.

Return ONLY a valid JSON array with this exact structure (no markdown, no extra text):
[
  {{
    "question": "Your question here?",
    "type": "technical|behavioral|situational",
    "difficulty": "{difficulty}",
    "expected_keywords": ["keyword1", "keyword2", "keyword3"]
  }}
]
"""

        try:
            response = self.model.generate_content(prompt)
            response_text = response.text.strip()

            # Clean markdown if present
            if response_text.startswith('```'):
                response_text = response_text.split('```')[1]
                if response_text.startswith('json'):
                    response_text = response_text[4:]
                response_text = response_text.strip()

            questions = json.loads(response_text)

            # Store questions to avoid repeats
            question_texts = [q['question'] for q in questions]
            if session_key not in self.question_history:
                self.question_history[session_key] = []
            self.question_history[session_key].extend(question_texts)

            return questions

        except Exception as e:
            print(f"Error generating questions: {e}")
            return self._get_fallback_questions(role, difficulty, num_questions)

    def evaluate_interview_answer(
        self,
        question: str,
        user_answer: str,
        expected_keywords: List[str],
        difficulty: str
    ) -> Dict:
        """Evaluate user's answer using Gemini AI"""
        if not self.model:
            return self._get_fallback_evaluation(user_answer, expected_keywords)

        prompt = f"""
You are an expert technical interviewer. Evaluate the following interview answer.

Question: {question}
Difficulty: {difficulty}
Expected Keywords: {', '.join(expected_keywords)}

Candidate's Answer:
{user_answer}

Provide evaluation in this EXACT JSON format (no markdown, no extra text):
{{
  "score": <number between 0-100>,
  "feedback": "<constructive feedback explaining the score, what was good, what could be improved>",
  "matched_keywords": ["<keywords from expected list that were covered>"],
  "strengths": ["<2-3 strengths of the answer>"],
  "improvements": ["<2-3 areas to improve>"]
}}

Scoring criteria:
- Correctness and accuracy
- Use of expected keywords and concepts
- Clarity and structure
- Depth of understanding
- Practical examples (if provided)
"""

        try:
            response = self.model.generate_content(prompt)
            response_text = response.text.strip()

            # Clean markdown if present
            if response_text.startswith('```'):
                response_text = response_text.split('```')[1]
                if response_text.startswith('json'):
                    response_text = response_text[4:]
                response_text = response_text.strip()

            evaluation = json.loads(response_text)
            return evaluation

        except Exception as e:
            print(f"Error evaluating answer: {e}")
            return self._get_fallback_evaluation(user_answer, expected_keywords)

    def generate_learning_roadmap(
        self,
        current_skills: List[str],
        target_role: str,
        missing_skills: List[str]
    ) -> Dict:
        """Generate personalized learning roadmap using Gemini"""
        if not self.model:
            return self._get_fallback_roadmap(missing_skills)

        prompt = f"""
Create a detailed learning roadmap for someone transitioning to a {target_role} position.

Current Skills: {', '.join(current_skills)}
Skills to Acquire: {', '.join(missing_skills)}

Provide a structured learning path in this EXACT JSON format (no markdown):
{{
  "overview": "<2-3 sentence overview of the learning journey>",
  "estimated_duration": "<total time estimate>",
  "phases": [
    {{
      "phase_name": "<phase name>",
      "duration": "<time estimate>",
      "skills_to_learn": ["<skill1>", "<skill2>"],
      "resources": ["<resource1>", "<resource2>"],
      "projects": ["<project1>", "<project2>"],
      "milestones": ["<milestone1>", "<milestone2>"]
    }}
  ],
  "tips": ["<tip1>", "<tip2>", "<tip3>"]
}}

Make it practical, achievable, and focused on {target_role} requirements.
"""

        try:
            response = self.model.generate_content(prompt)
            response_text = response.text.strip()

            # Clean markdown if present
            if response_text.startswith('```'):
                response_text = response_text.split('```')[1]
                if response_text.startswith('json'):
                    response_text = response_text[4:]
                response_text = response_text.strip()

            roadmap = json.loads(response_text)
            return roadmap

        except Exception as e:
            print(f"Error generating roadmap: {e}")
            return self._get_fallback_roadmap(missing_skills)

    def _get_fallback_questions(self, role: str, difficulty: str, num: int) -> List[Dict]:
        """Fallback questions if Gemini API fails"""
        questions = [
            {
                "question": f"Tell me about your experience with {role}-related projects.",
                "type": "behavioral",
                "difficulty": difficulty,
                "expected_keywords": ["experience", "project", "development", "team"]
            },
            {
                "question": "What are your greatest strengths as a developer?",
                "type": "behavioral",
                "difficulty": difficulty,
                "expected_keywords": ["strengths", "skills", "expertise"]
            },
            {
                "question": "Describe a challenging technical problem you solved.",
                "type": "situational",
                "difficulty": difficulty,
                "expected_keywords": ["problem", "solution", "approach", "result"]
            },
            {
                "question": f"What technologies do you use for {role} development?",
                "type": "technical",
                "difficulty": difficulty,
                "expected_keywords": ["technology", "framework", "tools"]
            },
            {
                "question": "How do you stay updated with new technologies?",
                "type": "behavioral",
                "difficulty": difficulty,
                "expected_keywords": ["learning", "research", "community"]
            }
        ]
        return questions[:num]

    def _get_fallback_evaluation(self, answer: str, keywords: List[str]) -> Dict:
        """Fallback evaluation if Gemini API fails"""
        # Simple keyword matching
        matched = [kw for kw in keywords if kw.lower() in answer.lower()]
        score = (len(matched) / len(keywords)) * 100 if keywords else 50

        return {
            "score": round(score, 2),
            "feedback": f"Your answer covered {len(matched)} out of {len(keywords)} expected topics. Try to elaborate more on the missing concepts.",
            "matched_keywords": matched,
            "strengths": ["Answer provided"],
            "improvements": ["Add more technical details", "Include specific examples"]
        }

    def _get_fallback_roadmap(self, missing_skills: List[str]) -> Dict:
        """Fallback roadmap if Gemini API fails"""
        return {
            "overview": f"Learn {len(missing_skills)} essential skills through structured practice.",
            "estimated_duration": "3-6 months",
            "phases": [
                {
                    "phase_name": "Foundation",
                    "duration": "1-2 months",
                    "skills_to_learn": missing_skills[:len(missing_skills)//2],
                    "resources": ["Online courses", "Documentation"],
                    "projects": ["Practice projects"],
                    "milestones": ["Complete basics"]
                },
                {
                    "phase_name": "Advanced",
                    "duration": "2-4 months",
                    "skills_to_learn": missing_skills[len(missing_skills)//2:],
                    "resources": ["Advanced tutorials", "Projects"],
                    "projects": ["Real-world applications"],
                    "milestones": ["Build portfolio"]
                }
            ],
            "tips": ["Practice daily", "Build projects", "Join communities"]
        }
