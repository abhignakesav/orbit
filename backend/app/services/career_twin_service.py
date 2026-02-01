from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import json
import os
from typing import List, Dict
from .gemini_service import GeminiService

class CareerTwinService:
    def __init__(self):
        self.gemini_service = GeminiService()

        # Load career profiles
        profiles_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'career_profiles.json')
        with open(profiles_path, 'r') as f:
            data = json.load(f)
            self.career_profiles = data['profiles']

    def find_career_twin(
        self,
        user_skills: List[str],
        user_interests: List[str],
        user_education: str = ""
    ) -> Dict:
        """
        Find the closest career match using cosine similarity

        Args:
            user_skills: List of user's current skills
            user_interests: List of user's interests/areas of interest
            user_education: User's education background

        Returns:
            Dict with career twin details and roadmap
        """
        # Create user profile text
        user_profile = f"{' '.join(user_skills)} {' '.join(user_interests)} {user_education}"

        # Create profile texts for all career profiles
        profile_texts = []
        for profile in self.career_profiles:
            profile_text = f"{' '.join(profile['skills'])} {' '.join(profile['interests'])} {profile['education']}"
            profile_texts.append(profile_text)

        # Add user profile
        all_texts = profile_texts + [user_profile]

        # Calculate TF-IDF vectors
        vectorizer = TfidfVectorizer(lowercase=True, ngram_range=(1, 2))
        tfidf_matrix = vectorizer.fit_transform(all_texts)

        # Calculate cosine similarity between user and all profiles
        user_vector = tfidf_matrix[-1]
        profile_vectors = tfidf_matrix[:-1]

        similarities = cosine_similarity(user_vector, profile_vectors)[0]

        # Find best match
        best_match_idx = similarities.argmax()
        best_profile = self.career_profiles[best_match_idx]
        similarity_score = float(similarities[best_match_idx])

        # Calculate skill gaps
        user_skills_lower = set(s.lower() for s in user_skills)
        required_skills = set(s.lower() for s in best_profile['skills'])

        matched_skills = list(user_skills_lower & required_skills)
        missing_skills = list(required_skills - user_skills_lower)

        # Get roadmap (from profile data or generate with AI)
        roadmap = best_profile.get('roadmap', [])

        # If missing skills, generate personalized roadmap with AI
        ai_roadmap = None
        if missing_skills:
            ai_roadmap = self.gemini_service.generate_learning_roadmap(
                current_skills=user_skills,
                target_role=best_profile['name'],
                missing_skills=missing_skills
            )

        return {
            'career_twin': {
                'profile_name': best_profile['name'],
                'description': best_profile['description'],
                'similarity_score': round(similarity_score * 100, 2),
                'required_skills': best_profile['skills'],
                'matched_skills': matched_skills,
                'missing_skills': missing_skills,
                'experience_years': best_profile['experience_years'],
                'education': best_profile['education'],
                'interests': best_profile['interests']
            },
            'roadmap': roadmap,
            'ai_roadmap': ai_roadmap,
            'next_steps': self._generate_next_steps(missing_skills, best_profile)
        }

    def find_top_career_matches(
        self,
        user_skills: List[str],
        user_interests: List[str],
        top_n: int = 3
    ) -> List[Dict]:
        """Find top N career matches"""
        user_profile = f"{' '.join(user_skills)} {' '.join(user_interests)}"

        profile_texts = []
        for profile in self.career_profiles:
            profile_text = f"{' '.join(profile['skills'])} {' '.join(profile['interests'])}"
            profile_texts.append(profile_text)

        all_texts = profile_texts + [user_profile]

        vectorizer = TfidfVectorizer(lowercase=True, ngram_range=(1, 2))
        tfidf_matrix = vectorizer.fit_transform(all_texts)

        user_vector = tfidf_matrix[-1]
        profile_vectors = tfidf_matrix[:-1]

        similarities = cosine_similarity(user_vector, profile_vectors)[0]

        # Get top N matches
        top_indices = similarities.argsort()[-top_n:][::-1]

        matches = []
        for idx in top_indices:
            profile = self.career_profiles[idx]
            user_skills_lower = set(s.lower() for s in user_skills)
            required_skills = set(s.lower() for s in profile['skills'])

            matches.append({
                'profile_name': profile['name'],
                'description': profile['description'],
                'match_score': round(float(similarities[idx]) * 100, 2),
                'matched_skills': list(user_skills_lower & required_skills),
                'missing_skills': list(required_skills - user_skills_lower)
            })

        return matches

    def _generate_next_steps(self, missing_skills: List[str], profile: Dict) -> List[str]:
        """Generate actionable next steps"""
        steps = []

        if missing_skills:
            # Group skills by priority
            priority_skills = missing_skills[:3]
            steps.append(f"Priority: Learn {', '.join(priority_skills)}")

            if len(missing_skills) > 3:
                steps.append(f"Also consider: {', '.join(missing_skills[3:6])}")

        # Add project suggestions
        if profile.get('roadmap'):
            first_phase = profile['roadmap'][0]
            if first_phase.get('projects'):
                steps.append(f"Build projects: {', '.join(first_phase['projects'][:2])}")

        # General advice
        steps.append(f"Target experience: {profile['experience_years']}+ years in relevant field")
        steps.append("Network with professionals in this role")
        steps.append("Contribute to open-source projects")

        return steps
