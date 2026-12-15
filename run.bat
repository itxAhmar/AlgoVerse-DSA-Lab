@echo off
cd /d %~dp0
python -m pip install -r requirements.txt
start "" http://127.0.0.1:8000
cd backend && python main.py
pause
