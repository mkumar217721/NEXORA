import os

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from google import genai
from pydantic import BaseModel

load_dotenv()

app = FastAPI(
    title="NEXORA AI Service",
    description="AI service for the NEXORA platform",
    version="1.0.0"
)


class ChatRequest(BaseModel):
    message: str


@app.get("/")
def home():
    return {
        "success": True,
        "message": "Welcome to NEXORA AI Service",
        "status": "AI Service is running"
    }


@app.get("/health")
def health_check():
    return {
        "success": True,
        "service": "NEXORA AI Service",
        "status": "healthy"
    }


@app.post("/api/v1/chat")
def chat(request: ChatRequest):
    api_key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL", "gemini-3.8-flash")

    if not api_key:
        raise HTTPException(
            status_code=500,
            detail="Gemini API key is not configured"
        )

    if not request.message.strip():
        raise HTTPException(
            status_code=400,
            detail="Message cannot be empty"
        )

    try:
        client = genai.Client(api_key=api_key)

        response = client.models.generate_content(
            model=model,
            contents=request.message,
            config={
                "system_instruction": (
                    "You are NEXORA AI, an educational AI assistant. "
                    "Help students understand concepts clearly and accurately. "
                    "Use simple language and structured explanations."
                )
            }
        )

        return {
            "success": True,
            "user_message": request.message,
            "ai_response": response.text or "No response generated."
        }

    except Exception as error:
        print("Gemini API Error:", str(error))

        raise HTTPException(
            status_code=502,
            detail="AI service could not generate a response. Check server logs."
        )