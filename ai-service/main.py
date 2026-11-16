
from fastapi import FastAPI

app = FastAPI(
    title="NEXORA AI",
    description="AI service for NEXORA",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "message": "NEXORA AI Service is running!"
    }

@app.get("/health")
def health():
    return {
        "success": True,
        "service": "AI Service",
        "status": "healthy"
    }
