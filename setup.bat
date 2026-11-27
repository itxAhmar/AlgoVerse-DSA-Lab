@echo off
setlocal
set ROOT=%~dp0
where python >nul 2>nul || (echo Python 3.10+ is required.& pause & exit /b 1)
where npm >nul 2>nul || (echo Node.js 18+ and npm are required.& pause & exit /b 1)
echo [1/2] Preparing Python backend...
python -m venv "%ROOT%backend\.venv" || (pause & exit /b 1)
"%ROOT%backend\.venv\Scripts\python.exe" -m pip install --upgrade pip || (pause & exit /b 1)
"%ROOT%backend\.venv\Scripts\python.exe" -m pip install -r "%ROOT%backend\requirements.txt" || (pause & exit /b 1)
echo [2/2] Installing frontend dependencies...
cd /d "%ROOT%frontend"
npm install || (pause & exit /b 1)
echo Setup complete. Run start.bat to launch AlgoVerse.
pause
