
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(
    title="NEXORA AI Service",
    description="AI service for the NEXORA platform",
    version="1.0.0"
)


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


class ChatRequest(BaseModel):
    message: str


@app.post("/api/v1/chat")
def chat(request: ChatRequest):
    return {
        "success": True,
        "message": "Message received successfully",
        "user_message": request.message,
        "ai_response": "NEXORA AI Service is ready for AI integration."
    }
