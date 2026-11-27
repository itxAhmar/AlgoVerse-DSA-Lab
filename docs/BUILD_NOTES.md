# Build Notes

## v2 (2026-11-28)

- Algorithm execution and state transitions are Python-owned. React consumes the recorded JSON snapshots.
- Frontend is modular: `src/App.jsx` is only the router shell (layout, shared state, API actions). Pages live in `src/pages/`, shared UI in `src/components/ui.jsx`, 3D scenes in `src/components/three/`, and data in `src/lib/` (api, complexity, navigation, profile, quizData, webgl).
- Routes are real React Router 6 URLs (`/`, `/dashboard`, `/data-lab`, `/searching`, `/sorting`, `/race`, `/step-explorer`, `/complexity`, `/comparison`, `/analytics`, `/challenges`, `/data-structures`, `/workspace`, `/about`). `frontend/vercel.json` provides the SPA fallback for hosted deployments.
- 3D: `Hero3D` (glass cubes, data core, particles, network lines, mouse parallax), `MuseGuide` (stylised glass guide — eyes track the pointer, blinks, expressions neutral/thinking/happy/wow; 2D SVG fallback when WebGL is unavailable), `Array3D` (backend steps rendered as 3D blocks in the searching/sorting labs, 2D/3D toggle). All Three.js code is lazy-loaded via `React.lazy`.
- University of Layyah is shown as a text + "UL" monogram mark linked to https://www.ul.edu.pk/ — no official logo image is used (no verified asset was found; the uol.edu.pk logo belongs to the University of Lahore). Supervisor: Muhammad Irshad. Developer: Muhammad Ahmar, photo at `frontend/public/assets/muhammad-ahmar.jpg`. Department/degree/semester are editable placeholders, never invented.
- Data Lab preserves the original dataset separately (`av-dataset-original`) with restore / save-as-original actions.
- Quiz: 12 questions (Easy/Medium/Hard), streaks, best score, attempts, achievements in localStorage (`av-quiz-stats`).
- Backend verification: 23 unit, API and edge-case tests pass (`backend/tests/`, including `test_edge_cases.py`).
- Frontend verification: `npm run build` passes with no errors; live smoke checks against the running backend (health, binary search, quick sort, race, stack push) and production preview (200 on `/` and `/dashboard`, photo 200).
- Shared design tokens are defined in `DESIGN.md` and mapped to CSS variables in `frontend/src/styles/global.css`.
- Cross-screen navigation, state, feedback, and persistence decisions are in `UX-CONTRACT.md`.
- Browser localStorage is used for this no-auth student demo; it is not a cloud account or backup mechanism.
- The frontend uses an authored visual language with accessible native buttons and form controls. Formal WCAG conformance requires a separate manual and automated audit.

## v1

- Backend verification: 12 unit and API tests pass with the included test suite.
- Frontend source files pass JSX/JavaScript syntax validation; run `npm run build` after dependency installation for the production Vite build.
