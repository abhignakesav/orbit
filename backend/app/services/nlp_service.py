import spacy
import nltk
from nltk.tokenize import word_tokenize, sent_tokenize
from nltk.corpus import stopwords
import re
import json
from typing import List, Set, Dict
import os

# Download required NLTK data
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt', quiet=True)

try:
    nltk.data.find('corpora/stopwords')
except LookupError:
    nltk.download('stopwords', quiet=True)

class NLPService:
    def __init__(self):
        # Load spaCy model (download with: python -m spacy download en_core_web_sm)
        try:
            self.nlp = spacy.load("en_core_web_sm")
        except:
            print("SpaCy model not found. Run: python -m spacy download en_core_web_sm")
            self.nlp = None

        self.stop_words = set(stopwords.words('english'))

        # Load skills database
        skills_db_path = os.path.join(os.path.dirname(__file__), '..', 'data', 'skills_database.json')
        with open(skills_db_path, 'r') as f:
            skills_data = json.load(f)
            self.all_skills = self._extract_all_skills(skills_data)
            self.job_roles = skills_data['job_roles']

    def _extract_all_skills(self, skills_data: Dict) -> Set[str]:
        """Extract all unique skills from the database"""
        skills = set()

        # From job roles
        for role_data in skills_data['job_roles'].values():
            skills.update(role_data.get('core_skills', []))
            skills.update(role_data.get('preferred_skills', []))

        # From skill categories
        for category_skills in skills_data['skill_categories'].values():
            skills.update(category_skills)

        return {skill.lower() for skill in skills}

    def clean_text(self, text: str) -> str:
        """Clean and normalize text"""
        # Convert to lowercase
        text = text.lower()
        # Remove extra whitespace
        text = re.sub(r'\s+', ' ', text)
        # Remove special characters but keep letters, numbers, and basic punctuation
        text = re.sub(r'[^a-zA-Z0-9\s.,;:()\-+#]', '', text)
        return text.strip()

    def tokenize(self, text: str) -> List[str]:
        """Tokenize text into words"""
        return word_tokenize(text)

    def remove_stopwords(self, tokens: List[str]) -> List[str]:
        """Remove stopwords from tokens"""
        return [token for token in tokens if token.lower() not in self.stop_words]

    def extract_skills(self, text: str) -> List[str]:
        """Extract skills from text using multiple methods"""
        skills_found = set()
        text_lower = text.lower()

        # Method 1: Direct matching from skills database
        for skill in self.all_skills:
            # Check if skill appears as whole word
            pattern = r'\b' + re.escape(skill.lower()) + r'\b'
            if re.search(pattern, text_lower):
                skills_found.add(skill.title())

        # Method 2: spaCy NER for additional entities
        if self.nlp:
            doc = self.nlp(text)
            for ent in doc.ents:
                if ent.label_ in ['ORG', 'PRODUCT', 'LANGUAGE']:
                    # Check if it's a skill
                    if ent.text.lower() in self.all_skills:
                        skills_found.add(ent.text.title())

        # Method 3: Common patterns
        # Programming languages: Python, Java, etc.
        prog_langs = ['python', 'java', 'javascript', 'c++', 'c#', 'go', 'ruby', 'php', 'swift', 'kotlin', 'rust', 'scala']
        for lang in prog_langs:
            if lang in text_lower:
                skills_found.add(lang.title())

        # Frameworks and libraries
        frameworks = ['react', 'vue', 'angular', 'django', 'flask', 'fastapi', 'express', 'spring', 'node.js', 'tensorflow', 'pytorch']
        for fw in frameworks:
            if fw in text_lower:
                skills_found.add(fw.title())

        return sorted(list(skills_found))

    def extract_entities(self, text: str) -> Dict[str, List[str]]:
        """Extract named entities from text"""
        if not self.nlp:
            return {}

        doc = self.nlp(text)
        entities = {}

        for ent in doc.ents:
            if ent.label_ not in entities:
                entities[ent.label_] = []
            entities[ent.label_].append(ent.text)

        return entities

    def extract_education(self, text: str) -> List[str]:
        """Extract education information"""
        education_keywords = ['b.tech', 'b.e.', 'm.tech', 'm.e.', 'phd', 'bachelor', 'master', 'diploma', 'degree', 'university', 'college']
        education = []

        sentences = sent_tokenize(text)
        for sentence in sentences:
            if any(keyword in sentence.lower() for keyword in education_keywords):
                education.append(sentence.strip())

        return education

    def extract_experience_years(self, text: str) -> int:
        """Extract years of experience from text"""
        # Pattern: "5 years", "5+ years", "5-7 years"
        patterns = [
            r'(\d+)\+?\s*years?',
            r'(\d+)\s*-\s*\d+\s*years?'
        ]

        years = []
        for pattern in patterns:
            matches = re.findall(pattern, text.lower())
            years.extend([int(m) if isinstance(m, str) else int(m[0]) for m in matches])

        return max(years) if years else 0

    def calculate_keyword_density(self, text: str, keywords: List[str]) -> float:
        """Calculate keyword density in text"""
        if not keywords:
            return 0.0

        text_lower = text.lower()
        total_keywords = len(keywords)
        found_keywords = sum(1 for keyword in keywords if keyword.lower() in text_lower)

        return (found_keywords / total_keywords) * 100 if total_keywords > 0 else 0.0

    def get_required_skills_for_role(self, role: str) -> Dict[str, List[str]]:
        """Get required skills for a job role"""
        role_data = self.job_roles.get(role, {})
        return {
            'core_skills': role_data.get('core_skills', []),
            'preferred_skills': role_data.get('preferred_skills', [])
        }
