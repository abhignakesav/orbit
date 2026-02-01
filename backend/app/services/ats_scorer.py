from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np
from typing import Dict, List, Tuple
import json
import os
from .nlp_service import NLPService

class ATSScorer:
    def __init__(self):
        self.nlp_service = NLPService()
        self.tfidf_vectorizer = TfidfVectorizer(
            max_features=1000,
            ngram_range=(1, 2),
            stop_words='english'
        )

        # Load job roles data
        skills_db_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'skills_database.json')
        with open(skills_db_path, 'r') as f:
            skills_data = json.load(f)
            self.job_roles = skills_data['job_roles']

    def calculate_ats_score(self, resume_text: str, mode: str = "standard") -> Dict:
        """
        Calculate comprehensive ATS score

        Args:
            resume_text: Raw text from resume
            mode: "standard" (rule-based) or "ai" (AI-powered)

        Returns:
            Dict with scoring breakdown
        """
        # Clean text
        cleaned_text = self.nlp_service.clean_text(resume_text)

        # Extract skills
        extracted_skills = self.nlp_service.extract_skills(resume_text)

        # Calculate different score components
        format_score = self._calculate_format_score(resume_text)
        keyword_score = self._calculate_keyword_score(resume_text, extracted_skills)
        section_score, section_completeness = self._calculate_section_score(resume_text)
        skill_match_score = self._calculate_skill_match_score(extracted_skills)

        # Calculate overall ATS score (weighted average)
        overall_score = (
            format_score * 0.20 +
            keyword_score * 0.30 +
            section_score * 0.25 +
            skill_match_score * 0.25
        )

        # Generate feedback
        suggestions = self._generate_suggestions(
            format_score, keyword_score, section_score,
            skill_match_score, extracted_skills, section_completeness
        )

        # Identify weak sections and gaps
        weak_sections = self._identify_weak_sections(section_completeness)
        keyword_gaps = self._identify_keyword_gaps(extracted_skills)
        missing_skills = self._identify_missing_skills(extracted_skills)

        return {
            'ats_score': round(overall_score, 2),
            'format_score': round(format_score, 2),
            'keyword_match_score': round(keyword_score, 2),
            'section_completeness_score': round(section_score, 2),
            'skill_match_score': round(skill_match_score, 2),
            'extracted_skills': extracted_skills,
            'missing_skills': missing_skills,
            'weak_sections': weak_sections,
            'keyword_gaps': keyword_gaps,
            'section_completeness': section_completeness,
            'suggestions': suggestions
        }

    def _calculate_format_score(self, text: str) -> float:
        """Calculate formatting score based on structure"""
        score = 0.0
        max_score = 100.0

        # Check length (not too short, not too long)
        word_count = len(text.split())
        if 300 <= word_count <= 1500:
            score += 30
        elif 200 <= word_count < 300 or 1500 < word_count <= 2000:
            score += 20
        else:
            score += 10

        # Check for section headers
        sections = ['education', 'experience', 'skills', 'project']
        found_sections = sum(1 for section in sections if section in text.lower())
        score += (found_sections / len(sections)) * 30

        # Check for contact information
        has_email = bool(self.nlp_service.extract_entities(text).get('EMAIL', False)) or '@' in text
        has_phone = bool(self.nlp_service.extract_entities(text).get('PHONE', False)) or any(char.isdigit() for char in text[:200])

        if has_email:
            score += 20
        if has_phone:
            score += 20

        return min(score, max_score)

    def _calculate_keyword_score(self, text: str, skills: List[str]) -> float:
        """Calculate keyword density and relevance score"""
        # Base score from number of skills found
        if len(skills) >= 10:
            skill_score = 100
        elif len(skills) >= 7:
            skill_score = 80
        elif len(skills) >= 5:
            skill_score = 60
        elif len(skills) >= 3:
            skill_score = 40
        else:
            skill_score = 20

        # Check for action verbs
        action_verbs = [
            'developed', 'designed', 'implemented', 'created', 'built', 'managed',
            'led', 'achieved', 'improved', 'optimized', 'analyzed', 'collaborated'
        ]
        text_lower = text.lower()
        action_verb_count = sum(1 for verb in action_verbs if verb in text_lower)
        action_score = min((action_verb_count / 5) * 100, 100)

        # Combined score
        return (skill_score * 0.7 + action_score * 0.3)

    def _calculate_section_score(self, text: str) -> Tuple[float, Dict[str, bool]]:
        """Calculate score based on section completeness"""
        text_lower = text.lower()

        sections = {
            'contact_info': any(indicator in text for indicator in ['@', 'phone', 'email', 'linkedin']),
            'summary': any(keyword in text_lower for keyword in ['summary', 'objective', 'about']),
            'education': any(keyword in text_lower for keyword in ['education', 'university', 'college', 'degree', 'b.tech', 'm.tech']),
            'experience': any(keyword in text_lower for keyword in ['experience', 'work', 'employment', 'position']),
            'skills': any(keyword in text_lower for keyword in ['skills', 'technologies', 'technical']),
            'projects': any(keyword in text_lower for keyword in ['project', 'portfolio'])
        }

        completeness_count = sum(sections.values())
        total_sections = len(sections)

        score = (completeness_count / total_sections) * 100

        return score, sections

    def _calculate_skill_match_score(self, extracted_skills: List[str]) -> float:
        """Calculate how well skills match common requirements"""
        if not extracted_skills:
            return 0.0

        # Count skills by category
        skill_categories = {
            'programming': ['python', 'java', 'javascript', 'c++', 'c#'],
            'web': ['react', 'vue', 'angular', 'node.js', 'html', 'css'],
            'database': ['sql', 'mongodb', 'postgresql', 'mysql'],
            'cloud': ['aws', 'azure', 'gcp', 'docker', 'kubernetes'],
            'tools': ['git', 'linux', 'ci/cd']
        }

        categories_covered = 0
        for skills_list in skill_categories.values():
            if any(skill.lower() in [s.lower() for s in extracted_skills] for skill in skills_list):
                categories_covered += 1

        diversity_score = (categories_covered / len(skill_categories)) * 100

        # Quantity score
        quantity_score = min((len(extracted_skills) / 15) * 100, 100)

        return (diversity_score * 0.6 + quantity_score * 0.4)

    def calculate_job_match_score(self, resume_text: str, job_description: str) -> float:
        """Calculate match score between resume and job description using TF-IDF and Cosine Similarity"""
        try:
            # Prepare documents
            documents = [resume_text, job_description]

            # Calculate TF-IDF vectors
            tfidf_matrix = self.tfidf_vectorizer.fit_transform(documents)

            # Calculate cosine similarity
            similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]

            # Convert to percentage
            return round(similarity * 100, 2)
        except Exception as e:
            print(f"Error calculating job match: {e}")
            return 0.0

    def find_matching_jobs(self, resume_text: str, job_list: List[Dict]) -> List[Dict]:
        """Find top matching jobs for a resume"""
        matches = []

        for job in job_list:
            job_desc = f"{job.get('title', '')} {job.get('description', '')} {' '.join(job.get('required_skills', []))}"
            match_score = self.calculate_job_match_score(resume_text, job_desc)

            # Calculate skill overlap
            resume_skills = set(s.lower() for s in self.nlp_service.extract_skills(resume_text))
            job_skills = set(s.lower() for s in job.get('required_skills', []))

            matched_skills = list(resume_skills & job_skills)
            missing_skills = list(job_skills - resume_skills)

            matches.append({
                'job_id': str(job.get('_id', '')),
                'job_title': job.get('title', ''),
                'company': job.get('company', ''),
                'match_score': match_score,
                'matched_skills': matched_skills,
                'missing_skills': missing_skills
            })

        # Sort by match score
        matches.sort(key=lambda x: x['match_score'], reverse=True)

        return matches[:10]  # Return top 10

    def _generate_suggestions(self, format_score, keyword_score, section_score,
                              skill_score, skills, section_completeness) -> List[str]:
        """Generate actionable suggestions"""
        suggestions = []

        if format_score < 70:
            suggestions.append("Improve resume formatting and structure")
            suggestions.append("Ensure contact information is clearly visible")

        if keyword_score < 60:
            suggestions.append("Add more relevant technical skills")
            suggestions.append("Use more action verbs (developed, implemented, designed)")

        if section_score < 80:
            missing_sections = [section for section, present in section_completeness.items() if not present]
            if missing_sections:
                suggestions.append(f"Add missing sections: {', '.join(missing_sections)}")

        if skill_score < 50:
            suggestions.append("Increase skill diversity across different categories")
            suggestions.append("Add at least 8-10 relevant technical skills")

        if len(skills) < 5:
            suggestions.append("Include more technical skills relevant to your field")

        return suggestions

    def _identify_weak_sections(self, section_completeness: Dict[str, bool]) -> List[str]:
        """Identify weak or missing sections"""
        return [section for section, present in section_completeness.items() if not present]

    def _identify_keyword_gaps(self, extracted_skills: List[str]) -> List[str]:
        """Identify missing important keywords"""
        important_keywords = ['project', 'team', 'developed', 'implemented', 'designed', 'managed']
        gaps = [keyword for keyword in important_keywords if keyword not in ' '.join(extracted_skills).lower()]
        return gaps[:5]

    def _identify_missing_skills(self, extracted_skills: List[str]) -> List[str]:
        """Identify commonly expected skills that are missing"""
        common_skills = {
            'programming': ['python', 'java', 'javascript'],
            'web': ['react', 'node.js', 'html', 'css'],
            'database': ['sql', 'mongodb'],
            'tools': ['git', 'docker']
        }

        extracted_lower = [s.lower() for s in extracted_skills]
        missing = []

        for category, skills_list in common_skills.items():
            category_skills = [s for s in skills_list if s not in extracted_lower]
            missing.extend(category_skills[:2])  # Add up to 2 from each category

        return missing[:8]  # Return max 8 missing skills
