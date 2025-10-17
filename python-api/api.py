"""
FastAPI service for grammar correction using Google Gemini API.

Usage:
  python api.py

Endpoint:
  POST /predict
  Body: { "text": "your text here" }
  Response: { "corrected_text": "corrected text" }
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn
import google.generativeai as genai
import os

# Configuration
HOST = "127.0.0.1"
PORT = 5000
GEMINI_API_KEY = "AIzaSyA91Qu8C8xDq_cpr0zYIhT00UMlUWXD0Lc"

app = FastAPI(title="Grammar Correction API")

# Enable CORS for local dev
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure Gemini API
print("🤖 Initializing Gemini API for grammar correction...")
try:
    genai.configure(api_key=GEMINI_API_KEY)
    model = genai.GenerativeModel('gemini-pro')
    print("✅ Gemini API configured successfully!")
except Exception as e:
    print(f"❌ Failed to configure Gemini API: {e}")
    raise


class PredictRequest(BaseModel):
    text: str


class PredictResponse(BaseModel):
    corrected_text: str


@app.get("/")
def root():
    return {"status": "ok", "message": "Grammar Correction API is running"}


@app.get("/health")
def health():
    return {"status": "healthy"}


@app.post("/predict", response_model=PredictResponse)
def predict(request: PredictRequest):
    try:
        if not request.text or not request.text.strip():
            raise HTTPException(status_code=400, detail="Text cannot be empty")

        print(f"📝 Received text: {request.text}")

        # Create grammar correction prompt for Gemini
        prompt = f"""You are a grammar correction assistant. Correct the following text for grammar, spelling, and punctuation errors. 
Return ONLY the corrected text without any explanations or additional comments.

Text to correct: {request.text}

Corrected text:"""

        # Generate correction using Gemini
        print("🤖 Calling Gemini API...")
        response = model.generate_content(prompt)
        corrected = response.text.strip()
        print(f"✅ Corrected text: {corrected}")

        return PredictResponse(corrected_text=corrected)

    except Exception as e:
        print(f"❌ Error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")


if __name__ == "__main__":
    print(f"\n🚀 Starting server on http://{HOST}:{PORT}")
   
    print(f"Test with: curl -X POST http://{HOST}:{PORT}/predict -H 'Content-Type: application/json' -d '{{\"text\":\"This are wrong\"}}'")
    uvicorn.run(app, host=HOST, port=PORT)
