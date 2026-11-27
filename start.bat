@echo off
set ROOT=%~dp0
if not exist "%ROOT%backend\.venv\Scripts\python.exe" (
  echo Run setup manually first: create backend venv, pip install -r backend\requirements.txt, and npm install in frontend.
  pause
  exit /b 1
)
start "AlgoVerse API" /D "%ROOT%backend" cmd /k ".venv\Scripts\python.exe -m uvicorn main:app --reload --host 127.0.0.1 --port 8000"
start "AlgoVerse Frontend" /D "%ROOT%frontend" cmd /k "npm run dev -- --host 0.0.0.0"
echo AlgoVerse windows started. Open http://localhost:5173
