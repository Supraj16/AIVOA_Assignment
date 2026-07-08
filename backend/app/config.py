import os
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    # Enter your actual Groq API Key here or in a .env file later
    GROQ_API_KEY: str = ""
    DATABASE_URL: str = "sqlite:///./crm.db" 

    class Config:
        env_file = os.path.join(os.path.dirname(os.path.dirname(__file__)), ".env")

settings = Settings()