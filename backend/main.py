from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="Poster Studio AI API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class PosterBrief(BaseModel):
    category: str = Field(min_length=1, max_length=60)
    description: str = Field(min_length=3, max_length=3000)
    language: str = "English"

@app.get("/")
def root():
    return {"message": "Poster Studio AI API"}

@app.get("/health")
def health():
    return {"status": "ok", "service": "poster-studio-ai"}

@app.post("/api/posters/brief")
def create_brief(payload: PosterBrief):
    # Phase 1: validate and return the brief.
    # AI generation will be added in a later phase using a server-side API key.
    return {
        "accepted": True,
        "category": payload.category,
        "description": payload.description,
        "language": payload.language,
        "next_step": "Connect the template editor and AI image generation service."
    }
