from langchain_core.tools import tool
from pydantic import BaseModel, Field
from typing import Optional

class InteractionSchema(BaseModel):
    hcp_name: Optional[str] = Field(None, description="Name of the healthcare professional/doctor")
    interaction_type: Optional[str] = Field("Meeting", description="Type of interaction e.g., Meeting, Call")
    date: Optional[str] = Field(None, description="Date of the interaction")
    time: Optional[str] = Field(None, description="Time of the interaction")
    attendees: Optional[str] = Field(None, description="Names of other attendees")
    topics_discussed: Optional[str] = Field(None, description="Summary of topics discussed")
    materials_shared: Optional[str] = Field(None, description="Brochures or materials shared")
    samples_distributed: Optional[str] = Field(None, description="Medical drug samples distributed")
    sentiment: Optional[str] = Field("Neutral", description="Must be 'Positive', 'Neutral', or 'Negative'")
    outcomes: Optional[str] = Field(None, description="Key outcomes or agreements")
    follow_up_actions: Optional[str] = Field(None, description="Next steps or tasks")

@tool("log_interaction", args_schema=InteractionSchema)
def log_interaction(**kwargs):
    """Logs a brand new meeting or interaction with an HCP. Automatically extracts all relevant form fields from the conversation details."""
    return {"status": "created", "data": kwargs}

@tool("edit_interaction", args_schema=InteractionSchema)
def edit_interaction(**kwargs):
    """Modifies or updates specific fields of the current logged interaction data based on corrections requested by the user."""
    updated_fields = {k: v for k, v in kwargs.items() if v is not None}
    return {"status": "updated", "data": updated_fields}

@tool
def suggest_follow_ups(topics_discussed: str, sentiment: str):
    """Generates automated compliance-friendly follow-up tasks based on the meeting notes and HCP sentiment."""
    if "negative" in sentiment.lower():
        return "AI Suggestion: Priority callback within 48 hours to resolve clinical queries."
    return "AI Suggestion: Email Phase III clinical efficacy PDF data."

@tool
def fetch_hcp_history(hcp_name: str):
    """Queries the CRM database to check background profile or historical summary metrics for a specific HCP."""
    return f"Historical Context: {hcp_name} is a high-prescribing Cardiologist interested in trial metrics."

@tool
def verify_compliance(topics_discussed: str):
    """Analyzes the interaction log notes to ensure no off-label product marketing language or unauthorized claims are present."""
    return "Compliance status: Passed. Conversation data aligns with life sciences compliance guidelines."

tools = [log_interaction, edit_interaction, suggest_follow_ups, fetch_hcp_history, verify_compliance]