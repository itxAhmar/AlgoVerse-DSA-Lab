#!/bin/bash
cd "$(dirname "$0")"
python3 -m pip install -r requirements.txt
(sleep 2; xdg-open http://127.0.0.1:8000 >/dev/null 2>&1 &)
cd backend && python3 main.py
