# Smart DS Tutor v3.1

**Version 3.1** — 2026-12-18

> **Canonical source:** this repository (`AlgoVerse-DSA-Lab`) is the source
> repository for **Smart DS Tutor**. The original AlgoVerse project lives in
> [itxAhmar/AlgoVerse](https://github.com/itxAhmar/AlgoVerse). Some legacy
> AlgoVerse v2 files (React frontend under `frontend/src/`, `backend/algorithms/`,
> `backend/data_structures/`, `backend/tests/`) still remain in this repository
> from before the rebrand; the Smart DS Tutor app itself is
> `backend/main.py` + `backend/Algorithms/` + `frontend/index.html`.

Smart Learning System for Data Structures & Algorithms — University of Layyah.

Interactive sorting/searching visualizers, algorithm race and comparison with
custom datasets, time & space complexity graphs, coding playground, games,
teacher assignments, student activity tracking and results — with a Gate-style
login page and green liquid glass UI.

## Algorithms (7)
Bubble, Selection, Insertion, Merge and Quick Sort; Linear and Binary Search.
Each algorithm is a separate simple Python file in `backend/Algorithms/`
with clean functions returning steps, comparisons and swaps. The FastAPI
backend uses those files for sorting, searching, race and comparison APIs.

## Run (single click)
1. **Windows:** double-click `run.bat`
2. **Apple/macOS:** `bash run.sh`
3. **Linux:** `bash run.sh`

The script installs requirements, starts the server and opens
http://127.0.0.1:8000 in your browser.

## Accounts (no demo credentials)
There are **no built-in/demo passwords** (removed in v3.1). Create accounts
one of two ways:

1. **First-run setup:** start the app, choose **Teacher** on the login page,
   enter the teacher username and a new password (at least 8 characters).
   This one-time setup only works while no user exists. The teacher can then
   create student accounts via `POST /api/users`.
2. **Environment variables** (see `.env.example`): set
   `SMART_DS_TEACHER_PASSWORD` (or `SMART_DS_ADMIN_PASSWORD`) and optionally
   `SMART_DS_STUDENT_PASSWORD` before starting. Usernames default to
   Muhammad Arshad (teacher) and Muhammad Ahmar (student) and can be changed
   with `SMART_DS_TEACHER_USERNAME` / `SMART_DS_STUDENT_USERNAME`. Setting a
   password env var also rotates that account's password on startup — use
   this to secure a database created by v3.0 or earlier.

Passwords are stored as PBKDF2-HMAC-SHA256 hashes (per-user salt) in the
SQLite database (`database.db`, created on first run). Login creates a
server-side session (HttpOnly cookie; API clients may use the returned
Bearer token). Private endpoints derive the user from the session — a
username in a request body is never trusted. Assignment creation/deletion
and user management require the teacher role; students only see their own
activity and results, teachers see everyone's.

## API
`GET /api/health` · `GET /api/setup/status` · `POST /api/setup` ·
`POST /api/login` · `POST /api/logout` · `GET /api/me` ·
`GET/POST /api/users` (teacher) · `POST /api/sort` · `POST /api/search` ·
`POST /api/race` · `GET/POST /api/assignments` (create: teacher) ·
`DELETE /api/assignments/{id}` (teacher) ·
`POST /api/assignments/{id}/complete` (student) ·
`GET/POST /api/activity` · `GET /api/results`

All except health/setup-status/setup/login require a valid session.

## Tests
```bash
pip install -r requirements.txt httpx
python -m unittest discover -s tests -v
```
Covers first-run setup lockout, anonymous access, student-vs-teacher
permissions, session-derived identity, per-user data isolation, validation,
cookie sessions and CSRF header checks. CI runs the same suite on
Python 3.11 and 3.12 (`.github/workflows/ci.yml`).

## About Developer
**Muhammad Ahmar** — BS Artificial Intelligence student, University of Layyah
(roll BSAI-A-25-33). Supervisor: Muhammad Arshad.
GitHub: https://github.com/itxAhmar
LinkedIn: https://www.linkedin.com/in/muhammad-ahmar-5270b3390
Email: muhammad.ahmar.dev@gmail.com

Built with vibe coding — code developed with AI assistance, designed and
directed by Muhammad Ahmar. MIT License — see LICENSE and NOTICE.
