# AlgoVerse — Interactive Data Structures & Algorithm Learning Lab

**Visualize the logic. Master the algorithm.**

AlgoVerse is a responsive learning environment for experimenting with searching, sorting, algorithm complexity, and core data structures. The frontend visualizes traces returned by a **Python/FastAPI engine**. JavaScript is used for interface behavior and rendering only; the algorithm implementations live in Python.

**Version 2.0.0** — React Router routes, a real Three.js hero scene with a Muse-like 3D guide, modular pages/components, 3D array visualisation, an expanded quiz, and 23 passing Python tests.

## What is included

### Experience
- Cinematic landing page with a real WebGL hero (glass cubes, data core, particle field, mouse parallax) and **Muse**, a stylised glass guide whose eyes follow the pointer, who blinks, looks around, and changes expression (neutral / thinking / happy / wow). A 2D fallback renders if WebGL is unavailable. Three.js scenes are lazy-loaded so the first paint stays light.
- Splash screen (once per browser session), floating glass navigation, page transitions, reduced-motion support.
- University of Layyah shown at the top of every page as a text + "UL" monogram mark (linked to https://www.ul.edu.pk/), with Project Supervisor **Muhammad Irshad** credited on the landing page and About page. No official logo image is used — see the note in the footer.
- About Developer page for **Muhammad Ahmar** (GitHub https://github.com/itxAhmar, LinkedIn, muhammad.ahmar.dev@gmail.com) with his own black-and-white portrait (`frontend/public/assets/muhammad-ahmar.jpg`). Department / degree / semester are clearly editable placeholders, not invented.

### Learning workspace
- Learning dashboard with engine status, shared dataset summary, learning progress derived only from actual activity, saved experiments, and quick links.
- My Workspace for browser-local saved datasets and run history.

### Data and algorithm labs
- Data Lab: manual comma/space/newline input, add/remove values, random generator, sorted/reversed/duplicate/negative/nearly-sorted presets, shuffle, sort, clear, and reset sample. The **original dataset is preserved separately** and can be restored at any time.
- Searching Lab: Linear Search and Binary Search, target input, index/state trace, comparison/iteration counts, found/not-found readout, pseudocode, and a 2D/3D view toggle. Binary Search sorts a copy by default when needed; the shared input is never mutated.
- Sorting Lab: Bubble, Selection, Merge, and Quick Sort with snapshots, step navigation/playback, pseudocode, and a 2D/3D view toggle (real 3D blocks driven by backend steps).
- Step Explorer: play, pause, previous/next, replay, speed control, progress, step timeline, operation details, pseudocode line highlighting, and full-screen mode.
- Algorithm Race: same input, independent copies, repeated timing samples, comparisons/swaps/writes, mean runtime, and a winner measured from that run — never hardcoded.
- Complexity Center: best/average/worst time, space, stability, in-place property, explanation, pseudocode, trade-offs, and use cases.
- Comparison Center: theoretical matrix plus measured operation counts for two to six algorithms.
- Analytics & Reports: charts derived from actual saved runs and CSV export.
- Quiz & Challenge Mode: 12 questions across Easy / Medium / Hard (including predict-the-next-state questions), streaks, best score, attempts, and achievements — all persisted in localStorage.

### Data Structures Hub
- Array: insert, delete, update, search, and traversal.
- Linked List: singly, doubly, and circular modes; insert, delete, and traversal.
- Stack: push, pop, peek, plus explicit overflow/underflow checks (capacity 8).
- Queue / deque: enqueue/dequeue at both ends, front, and rear.
- Binary Search Tree: insert, delete, and inorder/preorder/postorder traversals.
- Graph: add vertex, add undirected edge, BFS, and DFS.

All structure operations are processed by Python and return the updated state to the visualizer.

## Routes

| Route | Page |
|---|---|
| `/` | Landing page |
| `/dashboard` | Learning dashboard |
| `/data-lab` | Data Lab |
| `/searching` | Searching Lab |
| `/sorting` | Sorting Lab |
| `/race` | Algorithm Race |
| `/step-explorer` | Step Explorer |
| `/complexity` | Complexity Center |
| `/comparison` | Comparison Center |
| `/analytics` | Analytics & Reports |
| `/challenges` | Quiz & Challenges |
| `/data-structures` | Data Structures Hub |
| `/workspace` | My Workspace |
| `/about` | About Developer |

## Technology

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, React Router 6 |
| 3D | Three.js, React Three Fiber 8, Drei 9 |
| UI motion | Framer Motion |
| Icons | Lucide React |
| Charts | Recharts |
| Backend | Python 3.10+, FastAPI, Pydantic |
| API | JSON over HTTP |
| Local persistence | Browser localStorage |

## Requirements

- Python 3.10 or newer
- Node.js 18 or newer (Node 20+ recommended)
- npm
- Linux, macOS, or Windows

## Quick start — Linux Mint / Ubuntu

From the extracted `AlgoVerse` directory:

```bash
chmod +x setup.sh start.sh
./setup.sh
./start.sh
```

Then open:

- Frontend: http://localhost:5173
- Backend health: http://127.0.0.1:8000/api/health
- API documentation: http://127.0.0.1:8000/docs

Keep the terminal running while using the app. Press `Ctrl+C` to stop both services.

### Manual setup

Terminal 1 — backend:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Terminal 2 — frontend:

```bash
cd frontend
npm install
npm run dev
```

Vite proxies `/api` requests to the local FastAPI service. For a separately hosted backend, set `VITE_API_BASE` to the backend origin before building the frontend. Example: copy `frontend/.env.example` to `frontend/.env` and edit it.

## Windows quick start

Run `setup.bat` once to install Python and frontend dependencies, then double-click `start.bat`. It opens a backend window and a frontend window.

## Run backend tests

```bash
cd backend
source .venv/bin/activate  # Windows: .venv\Scripts\activate
PYTHONPATH=. python -m unittest discover -s tests -v
```

23 tests: algorithm correctness, API routes, data-structure operations, and edge cases (empty, single element, duplicates, negatives, sorted/reverse-sorted, target not found, binary search with auto-sort on/off, stack/queue overflow/underflow, BST duplicate/delete-missing).

## Frontend build

```bash
cd frontend
npm run build   # production build into frontend/dist
npm run preview # serve the production build (SPA fallback included)
```

## API overview

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Backend status |
| GET | `/api/algorithms` | Available algorithms |
| POST | `/api/lab/search/linear` | Linear Search trace |
| POST | `/api/lab/search/binary` | Binary Search trace |
| POST | `/api/lab/sort` | Sorting trace |
| POST | `/api/lab/race` | Repeated sorting-algorithm benchmark |
| POST | `/api/lab/compare` | Measured comparison of 2–6 searching/sorting algorithms |
| POST | `/api/structures/operate` | Data-structure operation |

Example sorting request:

```bash
curl -X POST http://127.0.0.1:8000/api/lab/sort \
  -H 'Content-Type: application/json' \
  -d '{"algorithm":"bubble","values":[7,2,9,1,5]}'
```

Example structure request:

```bash
curl -X POST http://127.0.0.1:8000/api/structures/operate \
  -H 'Content-Type: application/json' \
  -d '{"structure":"stack","operation":"push","state":[8,16],"value":24}'
```

## Benchmark interpretation

- Comparisons, swaps, writes, iterations, recursion depth, and auxiliary-space estimates are counted by the Python algorithms.
- Runtime is measured with Python's high-resolution performance timer. Small-array timing is noisy and varies by machine, Python version, system load, and run-to-run effects.
- The race repeats each selected algorithm on the same input, reports the mean of the samples, and still displays operation counts from a recorded run. The displayed time winner is not a universal fastest-algorithm claim.
- Step histories are capped at 6,000 states per algorithm result to protect the API from very large traces. The dataset input limit is 500 values; practical visual traces are easier to inspect with smaller arrays.

## Project structure

```text
AlgoVerse/
├── backend/
│   ├── algorithms/
│   │   ├── searching/        # Linear Search, Binary Search
│   │   ├── sorting/          # Bubble, Selection, Merge, Quick
│   │   └── recorder.py       # Step snapshots and operation metrics
│   ├── data_structures/      # Array, list, stack, queue, tree, graph
│   ├── tests/                # 23 unit + API + edge-case tests
│   ├── main.py               # FastAPI routes
│   └── requirements.txt
├── frontend/
│   ├── public/assets/        # Developer portrait
│   ├── src/
│   │   ├── App.jsx           # Router shell: layout, state, API actions
│   │   ├── components/       # ui, ArrayViz, Metric, PageHeader, FloatingGuide
│   │   ├── components/three/ # Hero3D, MuseGuide, Array3D
│   │   ├── lib/              # api, complexity, data, navigation, profile, quizData, webgl
│   │   ├── pages/            # Home, Dashboard, DataLab, SearchLab, SortingLab,
│   │   │                     # Race, StepExplorer, Complexity, Comparison,
│   │   │                     # Analytics, Quiz, Structures, Workspace, About
│   │   └── styles/           # Design tokens and responsive UI (global.css)
│   ├── vercel.json           # SPA fallback for Vercel
│   └── package.json
├── docs/
├── render.yaml               # Backend deployment (Render)
├── DESIGN.md
├── UX-CONTRACT.md
├── README.md
├── setup.sh
└── start.sh
```

## Customization

- Visual design tokens and rationale: `DESIGN.md`.
- Cross-screen behavior and navigation: `UX-CONTRACT.md`.
- Update runtime CSS tokens in `frontend/src/styles/global.css` alongside `DESIGN.md`.
- Update the developer profile from the **About developer** page; it is stored in browser-local storage. Canonical profile facts live in `frontend/src/lib/profile.js`.

## Deployment notes

The frontend and backend are separate deployable services.

- **Frontend (Vercel):** import the `frontend/` folder; `frontend/vercel.json` provides the SPA fallback so deep routes (`/dashboard`, `/sorting`, …) serve `index.html`. Set `VITE_API_BASE` to the deployed backend origin before building.
- **Backend (Render/Railway):** `render.yaml` at the project root deploys `backend/` with `uvicorn main:app`. Or run manually: `uvicorn main:app --host 0.0.0.0 --port 8000` from `backend/`.
- Tighten FastAPI CORS origins to the deployed frontend domain before public release; the current permissive development policy is intended for a student project/demo environment.

## Current verification scope

- Python unit/API/edge-case tests: 23 passing (see above).
- Frontend production build (`npm run build`) passes with no errors; Three.js is code-split into a lazy chunk.
- Live smoke checks: `/api/health`, binary search, quick sort, race, and stack operation all verified over HTTP against the running backend; the production preview serves `/` and `/dashboard` (200) and the developer photo (200).
- Before public production deployment, add browser-level end-to-end tests and a full keyboard/screen-reader, mobile, high-contrast, and WCAG 2.2 AA audit. This README does not claim those checks have already passed.
