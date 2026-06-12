from flask import Flask, render_template, request, jsonify, make_response
from groq import Groq
from dotenv import load_dotenv
import os
import json

load_dotenv()

app = Flask(__name__)
client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

def generate_resume_content(data):
    prompt = f"""
You are a professional resume writer. Based on the following information, generate polished resume content.

User Info:
- Name: {data.get('name')}
- Email: {data.get('email')}
- Phone: {data.get('phone')}
- Location: {data.get('location')}
- LinkedIn: {data.get('linkedin', 'N/A')}
- GitHub: {data.get('github', 'N/A')}
- Job Title / Role: {data.get('role')}

Education:
{data.get('education')}

Skills:
{data.get('skills')}

Experience:
{data.get('experience')}

Projects:
{data.get('projects')}

Extra Info (certifications, achievements, etc.):
{data.get('extra', 'N/A')}

Generate the following in JSON format only (no extra text, no markdown):
{{
  "summary": "A concise 2-sentence professional summary (max 60 words)",
  "skills_formatted": ["skill1", "skill2", "skill3", ...],
  "experience_bullets": ["• bullet1", "• bullet2", "• bullet3"],
  "projects_formatted": ["• ProjectName — short description", ...],
  "education_formatted": "Degree — University (Years), GPA"
}}

Make it professional, ATS-friendly, and impressive. Use strong action verbs.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=1500,
        temperature=0.7
    )

    content = response.choices[0].message.content.strip()
    content = content.replace("```json", "").replace("```", "").strip()
    return json.loads(content)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate():
    try:
        data = request.json
        ai_content = generate_resume_content(data)
        return jsonify({"success": True, "data": data, "ai": ai_content})
    except Exception as e:
        return jsonify({"success": False, "error": str(e)}), 500


@app.route("/resume")
def resume():
    return render_template("resume.html")


if __name__ == "__main__":
    app.run(debug=True)