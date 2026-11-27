#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PY="$ROOT/backend/.venv/bin/python"
if [[ ! -x "$PY" || ! -d "$ROOT/frontend/node_modules" ]]; then
  echo "Dependencies are missing. Run ./setup.sh first."
  exit 1
fi
cleanup() {
  echo "\nStopping AlgoVerse services..."
  [[ -n "${FRONT_PID:-}" ]] && kill "$FRONT_PID" 2>/dev/null || true
  [[ -n "${BACK_PID:-}" ]] && kill "$BACK_PID" 2>/dev/null || true
  wait 2>/dev/null || true
}
trap cleanup EXIT INT TERM
(
  cd "$ROOT/backend"
  "$PY" -m uvicorn main:app --host 127.0.0.1 --port 8000
) &
BACK_PID=$!
(
  cd "$ROOT/frontend"
  npm run dev -- --host 0.0.0.0
) &
FRONT_PID=$!
echo ""
echo "AlgoVerse is starting..."
echo "Frontend: http://localhost:5173"
echo "API docs: http://127.0.0.1:8000/docs"
echo "Press Ctrl+C to stop."
wait
