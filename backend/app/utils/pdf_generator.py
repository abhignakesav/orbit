from fpdf import FPDF
from typing import Dict, List
import os

class ResumePDF(FPDF):
    def __init__(self, template="modern"):
        super().__init__()
        self.template = template

    def header(self):
        pass

    def footer(self):
        self.set_y(-15)
        self.set_font('Arial', 'I', 8)
        self.set_text_color(128, 128, 128)
        self.cell(0, 10, f'Page {self.page_no()}', 0, 0, 'C')

class PDFGenerator:
    @staticmethod
    def generate_modern_template(resume_data: Dict, output_path: str):
        """Generate modern template resume"""
        pdf = ResumePDF(template="modern")
        pdf.add_page()

        # Personal Info
        personal = resume_data.get('personal_info', {})
        pdf.set_font('Arial', 'B', 24)
        pdf.set_text_color(0, 51, 102)
        pdf.cell(0, 15, personal.get('name', 'Name'), 0, 1, 'C')

        pdf.set_font('Arial', '', 10)
        pdf.set_text_color(64, 64, 64)
        contact_info = f"{personal.get('email', '')} | {personal.get('phone', '')} | {personal.get('location', '')}"
        pdf.cell(0, 8, contact_info, 0, 1, 'C')
        pdf.ln(5)

        # Professional Summary
        if resume_data.get('professional_summary'):
            pdf.set_font('Arial', 'B', 14)
            pdf.set_text_color(0, 51, 102)
            pdf.cell(0, 10, 'PROFESSIONAL SUMMARY', 0, 1)
            pdf.set_font('Arial', '', 10)
            pdf.set_text_color(0, 0, 0)
            pdf.multi_cell(0, 5, resume_data['professional_summary'])
            pdf.ln(3)

        # Skills
        if resume_data.get('skills'):
            pdf.set_font('Arial', 'B', 14)
            pdf.set_text_color(0, 51, 102)
            pdf.cell(0, 10, 'SKILLS', 0, 1)
            pdf.set_font('Arial', '', 10)
            pdf.set_text_color(0, 0, 0)
            skills_text = ', '.join(resume_data['skills'])
            pdf.multi_cell(0, 5, skills_text)
            pdf.ln(3)

        # Experience
        if resume_data.get('experience'):
            pdf.set_font('Arial', 'B', 14)
            pdf.set_text_color(0, 51, 102)
            pdf.cell(0, 10, 'EXPERIENCE', 0, 1)

            for exp in resume_data['experience']:
                pdf.set_font('Arial', 'B', 11)
                pdf.set_text_color(0, 0, 0)
                pdf.cell(0, 6, exp.get('position', ''), 0, 1)

                pdf.set_font('Arial', 'I', 10)
                pdf.set_text_color(64, 64, 64)
                pdf.cell(0, 5, f"{exp.get('company', '')} | {exp.get('start_date', '')} - {exp.get('end_date', '')}", 0, 1)

                pdf.set_font('Arial', '', 10)
                pdf.set_text_color(0, 0, 0)
                for desc in exp.get('description', []):
                    pdf.multi_cell(0, 5, f"• {desc}")
                pdf.ln(2)

        # Education
        if resume_data.get('education'):
            pdf.set_font('Arial', 'B', 14)
            pdf.set_text_color(0, 51, 102)
            pdf.cell(0, 10, 'EDUCATION', 0, 1)

            for edu in resume_data['education']:
                pdf.set_font('Arial', 'B', 11)
                pdf.set_text_color(0, 0, 0)
                pdf.cell(0, 6, edu.get('degree', ''), 0, 1)

                pdf.set_font('Arial', '', 10)
                pdf.set_text_color(64, 64, 64)
                pdf.cell(0, 5, f"{edu.get('institution', '')} | {edu.get('start_date', '')} - {edu.get('end_date', '')}", 0, 1)
                pdf.ln(2)

        # Projects
        if resume_data.get('projects'):
            pdf.set_font('Arial', 'B', 14)
            pdf.set_text_color(0, 51, 102)
            pdf.cell(0, 10, 'PROJECTS', 0, 1)

            for proj in resume_data['projects']:
                pdf.set_font('Arial', 'B', 11)
                pdf.set_text_color(0, 0, 0)
                pdf.cell(0, 6, proj.get('name', ''), 0, 1)

                pdf.set_font('Arial', '', 10)
                pdf.multi_cell(0, 5, proj.get('description', ''))

                if proj.get('technologies'):
                    pdf.set_font('Arial', 'I', 9)
                    pdf.set_text_color(64, 64, 64)
                    pdf.multi_cell(0, 5, f"Technologies: {', '.join(proj['technologies'])}")
                pdf.ln(2)

        pdf.output(output_path)
        return output_path

    @staticmethod
    def generate_resume(resume_data: Dict, template: str, output_path: str):
        """Generate resume based on template"""
        if template == "modern":
            return PDFGenerator.generate_modern_template(resume_data, output_path)
        # Add other templates as needed
        return PDFGenerator.generate_modern_template(resume_data, output_path)
