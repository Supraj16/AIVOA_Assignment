from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from langchain_core.messages import HumanMessage, AIMessage

# Relative imports from our package setup
from .agent import agent_app

app = FastAPI(title="AI-First CRM HCP Module Backend")

# Enable CORS so your React frontend can talk to this API smoothly
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, lock this down to your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request schema for the chat endpoint
class ChatRequest(BaseModel):
    message: str
    chat_history: Optional[List[Dict[str, str]]] = []
    current_form_state: Optional[Dict[str, Any]] = {}

@app.get("/")
def read_root():
    return {"status": "online", "module": "HCP Interaction Logger"}

@app.post("/api/chat")
async def chat_endpoint(payload: ChatRequest):
    try:
        # 1. Reconstruct message history for LangGraph state context
        formatted_messages = []
        for msg in payload.chat_history:
            if msg.get("role") == "user":
                formatted_messages.append(HumanMessage(content=msg.get("content", "")))
            elif msg.get("role") == "assistant":
                formatted_messages.append(AIMessage(content=msg.get("content", "")))
        
        # Add the newest user message
        formatted_messages.append(HumanMessage(content=payload.message))
        
        # 2. Package initial graph state matching CRMState TypedDict
        initial_state = {
            "messages": formatted_messages,
            "form_state": payload.current_form_state or {}
        }
        
        # 3. Stream or run the graph execution synchronously
        output_state = agent_app.invoke(initial_state)
        
        # 4. Extract the agent's final text response and the accumulated form state updates
        final_message = output_state["messages"][-1].content
        updated_form = output_state.get("form_state", {})
        
        return {
            "response": final_message,
            "form_state": updated_form
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))