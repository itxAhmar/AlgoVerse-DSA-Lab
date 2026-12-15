# Smart DS Tutor v3.0

**Version 3.0** — 2026-12-15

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
- **Windows:** double-click `run.bat`
- **Linux:** `bash run.sh`

The script installs requirements, starts the server and opens
http://127.0.0.1:8000 in your browser.

## Demo accounts
| Role | Username | Password |
|---|---|---|
| Teacher | Muhammad Arshad | teacher123 |
| Student | Muhammad Ahmar | student123 |

Passwords are stored hashed (PBKDF2) in the SQLite database (`database.db`,
created on first run) which stores users, assignments, student activity
and results.

## API
`GET /api/health` · `POST /api/login` · `POST /api/sort` · `POST /api/search`
`POST /api/race` · `GET/POST /api/assignments` · `GET/POST /api/activity` · `GET /api/results`

## About Developer
**Muhammad Ahmar** — BS Artificial Intelligence student, University of Layyah
(roll BSAI-A-25-33). Supervisor: Muhammad Arshad.
GitHub: https://github.com/itxAhmar
LinkedIn: https://www.linkedin.com/in/muhammad-ahmar-5270b3390
Email: muhammad.ahmar.dev@gmail.com

Built with vibe coding — code developed with AI assistance, designed and
directed by Muhammad Ahmar. MIT License — see LICENSE and NOTICE.
