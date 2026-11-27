# AlgoVerse UX Contract

## Product context

- **Audience:** Students and self-directed learners studying data structures and algorithms.
- **Primary jobs:** Build datasets, run search/sort algorithms, inspect steps, compare measurements, learn complexity, practice quiz questions, and operate data structures.
- **Active locale:** English (browser locale for dates/numbers).
- **Timezone/calendar:** Browser-local display; backend stores UTC ISO timestamps in client history.
- **Accessibility target:** WCAG 2.2 AA target; browser/device verification remains required before claiming formal conformance.

## Visual contract

- Project design system: `DESIGN.md`.
- Runtime canonical source: CSS variables in `frontend/src/styles/global.css`.
- Mapping: `DESIGN.md` token values → `:root` CSS custom properties → shared React components.
- Theme: Midnight Liquid Glass, dark only in v1.

## Canonical UI Map

| Capability | Canonical owner | Source of truth | Allowed variants | Verification |
|---|---|---|---|---|
| Button | `ActionButton` / shared button classes | `DESIGN.md`, this contract | primary / outline / ghost | keyboard + visual states |
| Field | shared `Field`, `SelectField`, `NumberField` patterns | this contract | text / number / select / textarea | label + error + keyboard |
| Toast | App-level toast region | this contract | success / error | live status + dismiss |
| Navigation | `navGroups` + `navigate` in `App.jsx` | this contract | desktop rail / mobile drawer | route + focus/manual |
| Scrollbar | global CSS in `global.css` | `DESIGN.md` | density only | scroll operation |
| Dataset persistence | App localStorage state | this contract | local browser | reload + malformed storage |
| Algorithm engine | FastAPI Python modules | API implementation | searching / sorting / race | Python tests + API checks |
| Structure state | Python operations API + local React mirror | API implementation | array/list/stack/queue/tree/graph | operation tests |

## Navigation and routes

- `home`: public-style landing/entry route.
- `dashboard`: learning control center.
- `data`: shared dataset editor; changes affect search, sorting, race, and comparison labs.
- `search`, `sorting`, `race`, `explorer`: algorithm workflow pages.
- `complexity`, `compare`, `analytics`, `quiz`: learning and evidence pages.
- `structures`, `workspace`, `about`: data-structure operations, local saved items, creator profile.
- On mobile, navigation opens as a drawer over a scrim. Route changes close it.

## Flow ledger

| Operation | Trigger | Pending | Success | Failure recovery |
|---|---|---|---|---|
| Search | Run search | busy button label | trace, readout, history | show inline toast; preserve values/target |
| Sort | Run algorithm | busy button label | step trace, metrics, history | toast; preserve dataset |
| Race/compare | Run benchmark | busy button label | result cards and history | toast; preserve selection |
| Dataset save | Save dataset | local synchronous | saved item in workspace | preserve current dataset |
| Structure operation | Run operation | busy button label | state mirror updated | preserve prior state and show backend validation message |
| Clear history | Workspace action | immediate local change | activity list cleared | no server side effect |
| Reset structure | Reset | immediate local reset | starter structure restored | no server side effect |

## Data and state behavior

- Dataset size is limited to 500 integers; each value is bounded between -1,000,000 and 1,000,000 at the API boundary.
- Binary search auto-sorts a copy by default and preserves the shared dataset. Turning auto-sort off requires the user to supply sorted input.
- Race uses independent copies of the same input, repeats timing samples, and reports the mean. Comparison Center supports up to six searching/sorting algorithms; cross-task runtime is not a universal ranking. Timings are hardware/load dependent; operation counts are more stable.
- Search/sort/race execution is performed in Python. The frontend only displays returned states and metrics.
- Saved datasets, profile text, structure state and experiment history are local to the browser. They are not shared across devices or accounts.
- Destructive data operations (clear/delete) are undoable only by restoring or reloading a prior value; a future release should add confirmation/undo where appropriate.

## Feedback and error handling

- One App-level toast region reports success and errors, includes text, and can be dismissed.
- Backend error responses are surfaced as readable messages; no raw stack traces are shown to users.
- A disconnected Python service is reflected in the engine status and lab requests return an error message. Start the backend and retry.
- Data-entry validation preserves the entered draft and current dataset.

## Accessibility and responsive behavior

- Use semantic buttons, labels, text inputs, native selects, visible focus, accessible action names, and status role on toast.
- Do not rely on hover to expose essential actions.
- Mobile breakpoints reflow page grids and provide a navigation drawer.
- Reduced-motion preference disables non-essential animation.
- A full keyboard, screen-reader, contrast, and zoom audit remains a release task; no formal conformance claim is made by this starter project.
