from fastapi import FastAPI, HTTPException, Depends, Header
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import openai
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="LMS AI Service", version="1.0.0")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("ALLOWED_ORIGINS", "*").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# OpenAI setup
openai.api_key = os.getenv("OPENAI_API_KEY")

# API Key verification
API_KEY = os.getenv("AI_API_KEY", "your-secret-key")


def verify_api_key(x_api_key: str = Header(...)):
    if x_api_key != API_KEY:
        raise HTTPException(status_code=403, detail="Invalid API Key")
    return x_api_key


# Models
class QuizGenerationRequest(BaseModel):
    lesson_content: str
    num_questions: int = 5
    difficulty: str = "medium"


class Question(BaseModel):
    question_text: str
    question_type: str
    options: Optional[List[str]] = None
    correct_answer: str
    explanation: str
    points: int = 1


class TutorChatRequest(BaseModel):
    message: str
    course_context: Optional[str] = None
    conversation_history: Optional[List[dict]] = None


class CodeGradingRequest(BaseModel):
    code: str
    expected_output: str
    test_cases: List[dict]


# Endpoints
@app.get("/")
async def root():
    return {"message": "LMS AI Service is running", "version": "1.0.0"}


@app.post("/generate-questions", dependencies=[Depends(verify_api_key)])
async def generate_questions(request: QuizGenerationRequest):
    """
    Auto-generate quiz questions from lesson content using AI
    """
    try:
        prompt = f"""
        Based on the following lesson content, generate {request.num_questions} multiple-choice questions
        with difficulty level: {request.difficulty}.

        Lesson Content:
        {request.lesson_content}

        For each question, provide:
        1. The question text
        2. 4 multiple choice options (A, B, C, D)
        3. The correct answer
        4. A brief explanation

        Format the response as JSON with this structure:
        {{
            "questions": [
                {{
                    "question_text": "...",
                    "options": ["A. ...", "B. ...", "C. ...", "D. ..."],
                    "correct_answer": "A. ...",
                    "explanation": "...",
                    "points": 1
                }}
            ]
        }}
        """

        response = openai.ChatCompletion.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are an expert educational content creator."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.7,
        )

        result = response.choices[0].message.content

        # Parse and return questions
        import json
        questions_data = json.loads(result)

        return {
            "questions": questions_data["questions"],
            "generated_count": len(questions_data["questions"])
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/tutor-chat", dependencies=[Depends(verify_api_key)])
async def tutor_chat(request: TutorChatRequest):
    """
    Interactive AI tutor chat that helps students with course material
    """
    try:
        messages = [
            {
                "role": "system",
                "content": """You are an expert AI tutor helping students learn.
                Your role is to:
                - Provide clear, concise explanations
                - Ask probing questions to check understanding
                - Offer hints rather than direct answers when appropriate
                - Encourage critical thinking
                - Be patient and supportive

                Always maintain an encouraging and educational tone."""
            }
        ]

        # Add course context if provided
        if request.course_context:
            messages.append({
                "role": "system",
                "content": f"Course Context: {request.course_context}"
            })

        # Add conversation history
        if request.conversation_history:
            messages.extend(request.conversation_history)

        # Add current message
        messages.append({
            "role": "user",
            "content": request.message
        })

        response = openai.ChatCompletion.create(
            model="gpt-4",
            messages=messages,
            temperature=0.7,
            max_tokens=500,
        )

        assistant_message = response.choices[0].message.content

        return {
            "response": assistant_message,
            "usage": response.usage
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/grade-code", dependencies=[Depends(verify_api_key)])
async def grade_code(request: CodeGradingRequest):
    """
    Auto-grade simple code submissions
    """
    try:
        prompt = f"""
        Grade the following code submission:

        Code:
        ```
        {request.code}
        ```

        Expected Output: {request.expected_output}

        Test Cases:
        {request.test_cases}

        Provide:
        1. A score (0-100)
        2. Feedback on correctness
        3. Suggestions for improvement
        4. Whether the code passes all test cases

        Format as JSON:
        {{
            "score": 0-100,
            "passed": true/false,
            "feedback": "...",
            "suggestions": ["...", "..."]
        }}
        """

        response = openai.ChatCompletion.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are an expert code reviewer and educator."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.3,
        )

        import json
        result = json.loads(response.choices[0].message.content)

        return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/summarize-content", dependencies=[Depends(verify_api_key)])
async def summarize_content(content: str, max_length: int = 200):
    """
    Summarize lesson content for quick review
    """
    try:
        response = openai.ChatCompletion.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": "You are an expert at creating concise summaries."},
                {"role": "user", "content": f"Summarize the following in {max_length} words or less:\n\n{content}"}
            ],
            temperature=0.5,
        )

        return {
            "summary": response.choices[0].message.content
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
