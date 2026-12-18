# Changelog

## v3.1 — 2026-12-18
Security release (GitHub audit section 2.1). Frontend look and features preserved.

- Removed hardcoded demo teacher/student credentials; accounts now come from
  environment variables (`SMART_DS_TEACHER_PASSWORD` / `SMART_DS_ADMIN_PASSWORD`,
  `SMART_DS_STUDENT_PASSWORD`) or the one-time first-run setup, stored as
  PBKDF2-HMAC-SHA256 hashes
- Server-side sessions (HttpOnly cookie + optional Bearer token); the login
  page now authenticates against the backend and session restore is validated
  by `GET /api/me` instead of trusting local storage
- Teacher role required for assignment creation/deletion and user management;
  students complete assignments and only see their own activity/results
- Identity is derived from the session on every endpoint; caller-supplied
  usernames are rejected, request schemas are validated (extra fields refused)
- Race API declares no winner across unlike task types (sort vs search) and
  reports its methodology
- Added auth/API test suite (`tests/`) and GitHub Actions CI
- README labels this repository as the canonical Smart DS Tutor source and
  links the original AlgoVerse repository

## v3.0 — 2026-12-15
Smart DS Tutor release, updating the AlgoVerse-DSA-Lab repository (previously AlgoVerse v2).

- Rebranded to Smart DS Tutor — Smart Learning System, University of Layyah
- Gate-style two-step login (Teacher / Student) with green liquid glass UI
- 5 sorting algorithms (Bubble, Selection, Insertion, Merge, Quick) and
  Linear + Binary Search, each as a separate Python file in
  `backend/Algorithms/` with clean step-generating functions
- Algorithm race and comparison with searchable algorithm selectors,
  custom datasets, and time + space complexity graphs after every run
- FastAPI backend serving the frontend and algorithm APIs
- SQLite database for users, assignments, student activity and results
- Teacher assignments, VIP dashboard, student activity tracking and
  downloadable results report
- Single-click run scripts: `run.bat` (Windows) and `run.sh` (Linux)
- MIT LICENSE and NOTICE under Muhammad Ahmar

## v2 — 2026-11-27
AlgoVerse: complete DSA learning lab — React + Three.js + FastAPI.
