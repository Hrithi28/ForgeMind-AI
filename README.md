# ForgeMind AI - Agent Orchestration Platform

ForgeMind AI is an enterprise-grade AI Agent Orchestration Platform designed to act as a "Command Center" for managing, deploying, and orchestrating multiple intelligent AI agents and workflows. It provides serious AI infrastructure capabilities with a premium, modern user interface.

## 🌟 Features

*   **Command Center Dashboard:** Real-time metrics with count-up animations, custom HTML5 canvas charts for token usage and performance, and a live system health monitor.
*   **Agent Hub:** A dedicated view for managing AI agents, with dynamic status indicators and detailed performance metrics per agent. Create and deploy new agents directly from the UI.
*   **Workflow Builder:** An interactive, drag-and-drop workflow canvas for orchestrating multiple agents into complex pipelines (e.g., Data Input → LLM Agent → Conditional → Output).
*   **Prompt Studio:** A specialized editor for prompt engineering featuring split-pane views, variable extraction, model configuration sliders, and a simulated streaming response output for testing.
*   **Model Registry:** Manage deployed LLMs (Gemini, GPT-4, Claude, Llama) and view deep-dive analytics on latency, success rates, and monthly requests.
*   **Live System Logs:** A streaming log console that auto-scrolls with real-time system events.

## 🏗️ Architecture

ForgeMind AI is a full-stack application built with the following technologies:

### Frontend
*   **Tech:** HTML5, CSS3, Vanilla JavaScript (No heavy frameworks).
*   **Design:** Premium dark-mode glassmorphism aesthetics (`#060b18` backgrounds with vibrant cyan/violet/emerald accents).
*   **Data Visualization:** Custom charts drawn entirely on native HTML5 `<canvas>` elements for maximum performance.

### Backend
*   **Tech:** Python, FastAPI, Uvicorn.
*   **API:** RESTful endpoints for managing agents, workflows, and prompt execution. Serves the static frontend files.
*   **AI Integration Engine:** Built to connect with LangChain and external LLM providers. Currently uses a simulated execution engine for prompt testing to demonstrate end-to-end pipeline wiring.

### Database
*   **Tech:** SQLite, SQLAlchemy ORM.
*   **Persistence:** Stores agent configurations, metrics, and platform state persistently across sessions.

## 🚀 Getting Started

Follow these instructions to run the ForgeMind AI platform locally on your machine.

### Prerequisites

*   Python 3.8+ installed on your system.

### Installation & Execution

1.  **Navigate to the project directory:**
    Open your terminal and navigate to the folder containing the project files.
    ```bash
    cd C:\Users\hrith\.gemini\antigravity\scratch\forgemind-ai\
    ```

2.  **Install Dependencies:**
    Install the required Python packages for the backend.
    ```bash
    pip install -r requirements.txt
    ```

3.  **Start the Server:**
    Run the included startup script.
    ```bash
    python run.py
    ```

4.  **Access the Application:**
    *   **Web UI:** Open your browser and navigate to `http://localhost:8000`
    *   **API Documentation:** Access the interactive Swagger UI at `http://localhost:8000/docs`

## 📂 Project Structure

```text
forgemind-ai/
├── index.html          # Main Single Page Application structure
├── styles.css          # Design system, glassmorphism UI, animations
├── app.js              # Frontend logic, charts, API fetching
├── main.py             # FastAPI backend server and API routes
├── models.py           # SQLAlchemy database schemas
├── database.py         # SQLite connection setup
├── requirements.txt    # Python backend dependencies
└── run.py              # Startup script for Uvicorn server
```

## 🛠️ Next Steps & Extensibility

This project is built as a robust foundation. Future enhancements could include:
*   **Real LLM Connections:** Swapping the simulated prompt execution in `main.py` with real API calls to OpenAI, Google Gemini, or Anthropic using LangChain.
*   **Database Migration:** Upgrading from SQLite to PostgreSQL for production deployments.
*   **Advanced Workflows:** Implementing the actual backend execution logic for the visual Workflow Builder pipelines.
*   **Authentication:** Adding JWT-based user authentication and role-based access control (RBAC).
