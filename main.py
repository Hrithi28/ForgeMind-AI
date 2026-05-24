from fastapi import FastAPI, Depends, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from pydantic import BaseModel
import time
import os
from typing import List, Dict

import models
from database import engine, get_db

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="ForgeMind AI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for API
class AgentCreate(BaseModel):
    name: str
    type: str
    model: str
    status: str = "active"

class AgentResponse(AgentCreate):
    id: int
    tasks: int
    accuracy: str
    uptime: str
    icon: str
    color: str

    class Config:
        from_attributes = True

class PromptRequest(BaseModel):
    template: str
    variables: Dict[str, str]

# Seed DB if empty
@app.on_event("startup")
def startup_event():
    db = next(get_db())
    if db.query(models.Agent).count() == 0:
        default_agents = [
            {"name": "Sentinel", "type": "Security Analyst", "status": "active", "model": "gemini-2.5-pro", "tasks": 1247, "accuracy": "98.2%", "uptime": "99.9%", "icon": "🛡️", "color": "#00d4ff"},
            {"name": "Cortex", "type": "Research Agent", "status": "active", "model": "claude-3.5-sonnet", "tasks": 893, "accuracy": "96.8%", "uptime": "99.7%", "icon": "🔬", "color": "#7c3aed"},
            {"name": "Nexus", "type": "Data Pipeline", "status": "active", "model": "gpt-4-turbo", "tasks": 2451, "accuracy": "99.1%", "uptime": "99.8%", "icon": "🔗", "color": "#10b981"},
        ]
        for agent_data in default_agents:
            db_agent = models.Agent(**agent_data)
            db.add(db_agent)
        db.commit()

# --- API Endpoints ---

@app.get("/api/agents", response_model=List[AgentResponse])
def get_agents(db: Session = Depends(get_db)):
    return db.query(models.Agent).all()

@app.post("/api/agents", response_model=AgentResponse)
def create_agent(agent: AgentCreate, db: Session = Depends(get_db)):
    # Assign random icon/color based on type
    icon = "🤖"
    color = "#00d4ff"
    if "Research" in agent.type:
        icon = "🔬"
        color = "#7c3aed"
    elif "Code" in agent.type:
        icon = "💻"
        color = "#10b981"
        
    db_agent = models.Agent(
        name=agent.name,
        type=agent.type,
        model=agent.model,
        status=agent.status,
        icon=icon,
        color=color
    )
    db.add(db_agent)
    db.commit()
    db.refresh(db_agent)
    return db_agent

@app.post("/api/prompt/execute")
def execute_prompt(request: PromptRequest):
    # Simulated LLM execution based on inputs
    prompt = request.template
    for key, val in request.variables.items():
        prompt = prompt.replace(f"{{{{{key}}}}}", val)
        
    # Simulate processing time
    time.sleep(1.5)
    
    # Generate mock response
    response_text = f"Simulated LLM Response from ForgeMind Backend.\n\nI processed the following prompt:\n{prompt}\n\n**Analysis:**\n1. The inputs were mapped correctly.\n2. In a production environment, this would hit the API for the selected model.\n3. The backend is fully integrated and ready for API keys."
    
    return {"response": response_text}

# --- Serve Static Frontend ---
frontend_path = os.path.join(os.path.dirname(__file__))

@app.get("/")
def read_root():
    return FileResponse(os.path.join(frontend_path, "index.html"))

# Mount static files last so it doesn't override /api routes
app.mount("/", StaticFiles(directory=frontend_path, html=True), name="static")
