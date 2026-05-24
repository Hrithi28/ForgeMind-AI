import uvicorn

if __name__ == "__main__":
    print("Starting ForgeMind AI Backend Server...")
    print("UI will be available at: http://localhost:8000")
    print("API Docs available at: http://localhost:8000/docs")
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
