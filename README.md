# ⚡ AI Resume Builder

AI-powered resume builder using Flask + Groq (LLaMA 3.3). Fill a form, AI writes your resume, download as PDF.

## Setup

### 1. Open in VS Code Terminal

```bash
cd ai-resume-builder
```

### 2. Create Virtual Environment

```bash
python -m venv venv
venv\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Add Your Groq API Key

Open `.env` file and replace:
```
GROQ_API_KEY=your_groq_api_key_here
```
With your actual key from: https://console.groq.com

### 5. Run the App

```bash
python app.py
```

### 6. Open Browser

Go to: http://127.0.0.1:5000

## Features
- 3-step form (Personal → Education/Skills → Experience/Projects)
- AI generates professional summary, polished bullets, formatted skills
- Clean resume preview
- Print to PDF (Ctrl+P → Save as PDF)

## Tech Stack
- Flask (Python)
- Groq API (LLaMA 3.3-70b)
- Vanilla JS + CSS
- No database needed
