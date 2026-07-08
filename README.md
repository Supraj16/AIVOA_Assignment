# AI-First Life Sciences CRM HCP Module

A premium, modern monorepo implementation of an AI-First Healthcare Professional (HCP) Interaction Logger. Designed specifically for pharmaceutical and life sciences field representatives, this system eliminates tedious manual data entry by allowing users to log and modify complex medical meetings through a flexible split-screen form dashboard and an intelligent multi-turn conversational agent.

---

## 🚀 Key Project Features & Deliverables

*   **Dual-Input Architecture:** Seamless sync between high-density manual form fields (Redux-managed) and an unstructured chat interface.
*   **Multi-Turn Agentic Brain:** Powered by **LangGraph** and **Groq (Llama-3.3-70b)** for stable, zero-temperature deterministic entity parsing and tool calling.
*   **5 Native Compliance & Business Tools:** Full integration of regulatory, historical, and adaptive logging hooks.
*   **Premium UI Design:** Tailored high-contrast navy blue and violet theme utilizing Google's typography guidelines with global font configuration.

---

## 📁 Repository Structure

```text
AIVOA_Assignment/
├── backend/                  # Python FastAPI Backend Layer
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py          # FastAPI Core Core API routing & sys.path routing overrides
│   │   ├── agent.py         # LangGraph workflow compilation and CRMState tracking
│   │   ├── tools.py         # Structural definitions for the 5 clinical agent tools
│   │   └── config.py        # Pydantic environment configurations & API Key boundaries
│   ├── requirements.txt     # Complete Python pip dependency register
│   └── .env                 # Local environmental variables (Git ignored)
├── frontend/                 # React + Vite Frontend UI Layer
│   ├── src/
│   │   ├── assets/          # Static image and vector frameworks
│   │   ├── App.jsx          # Master Dashboard layout and split view components
│   │   ├── App.css          # Core custom styles (Navy Blue/Violet Theme)
│   │   ├── index.css        # Global CSS injectors configuring Google Inter typography
│   │   ├── main.jsx         # React application bootstrap entrypoint
│   │   └── store.js         # Redux global interaction state architecture
│   ├── package.json         # Node infrastructure configurations
│   └── vite.config.js       # Vite building compiler configurations
└── README.md                 # Primary system documentation file
