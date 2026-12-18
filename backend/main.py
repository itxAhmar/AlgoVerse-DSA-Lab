"""Smart DS Tutor backend - FastAPI + SQLite. Built by Muhammad Ahmar.

Security model (v3.1):
- No demo/default credentials in code. Accounts come from environment
  variables (SMART_DS_TEACHER_PASSWORD / SMART_DS_STUDENT_PASSWORD, with
  SMART_DS_ADMIN_PASSWORD accepted as the teacher password) or from the
  one-time first-run setup endpoint, which only works while no user exists.
- Passwords are stored as PBKDF2-HMAC-SHA256 hashes with per-user salts.
- Login creates a server-side session; only the SHA-256 hash of the random
  session token is stored. The token is sent as an HttpOnly cookie (and is
  also returned for API clients that prefer an Authorization: Bearer header).
- Every private endpoint derives the current user from the verified session.
  Usernames in request bodies are never trusted as identity (extra fields
  are rejected). Teacher-only actions check the session user's role.
"""
import datetime
import hashlib
import hmac
import os
import secrets
import sqlite3
import time
from pathlib import Path
from typing import Literal

from fastapi import Depends, FastAPI, HTTPException, Request, Response
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, ConfigDict, Field, field_validator

from Algorithms.bubble_sort import bubble_sort
from Algorithms.selection_sort import selection_sort
from Algorithms.insertion_sort import insertion_sort
from Algorithms.merge_sort import merge_sort
from Algorithms.quick_sort import quick_sort
from Algorithms.linear_search import linear_search
from Algorithms.binary_search import binary_search

BASE = Path(__file__).resolve().parent.parent
DB = Path(os.environ.get("SMART_DS_DB_PATH", BASE / "database.db"))
VERSION = "3.1"
SESSION_COOKIE = "sdt_session_token"
PBKDF2_ITERATIONS = 310_000
app = FastAPI(title="Smart DS Tutor", version=VERSION)
SORTS = {"bubble": bubble_sort, "selection": selection_sort, "insertion": insertion_sort,
         "merge": merge_sort, "quick": quick_sort}
SEARCH = {"linear": linear_search, "binary": binary_search}
META = {"bubble": ("Bubble Sort", "O(n^2)", "O(1)"), "selection": ("Selection Sort", "O(n^2)", "O(1)"),
        "insertion": ("Insertion Sort", "O(n^2)", "O(1)"), "merge": ("Merge Sort", "O(n log n)", "O(n)"),
        "quick": ("Quick Sort", "O(n log n)", "O(log n)"), "linear": ("Linear Search", "O(n)", "O(1)"),
        "binary": ("Binary Search", "O(log n)", "O(1)")}


def db():
    c = sqlite3.connect(DB)
    c.row_factory = sqlite3.Row
    return c


def hash_pw(pw, salt=None, iterations=PBKDF2_ITERATIONS):
    salt = salt or secrets.token_hex(16)
    digest = hashlib.pbkdf2_hmac("sha256", pw.encode(), bytes.fromhex(salt), iterations).hex()
    return salt, digest


def _columns(c, table):
    return {row[1] for row in c.execute(f"PRAGMA table_info({table})")}


def _upsert_env_user(c, username, role, password):
    if len(password) < 8:
        raise RuntimeError(f"Password for {role} account from environment must be at least 8 characters.")
    salt, digest = hash_pw(password)
    c.execute(
        "INSERT INTO users(username,role,salt,password_hash,iterations) VALUES(?,?,?,?,?) "
        "ON CONFLICT(username) DO UPDATE SET role=excluded.role, salt=excluded.salt, "
        "password_hash=excluded.password_hash, iterations=excluded.iterations",
        (username, role, salt, digest, PBKDF2_ITERATIONS),
    )


def init_db():
    DB.parent.mkdir(parents=True, exist_ok=True)
    c = db()
    c.executescript("""
    CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,username TEXT UNIQUE,role TEXT,salt TEXT,password_hash TEXT);
    CREATE TABLE IF NOT EXISTS assignments(id INTEGER PRIMARY KEY,title TEXT,description TEXT,created_by TEXT,created_at TEXT);
    CREATE TABLE IF NOT EXISTS activity(id INTEGER PRIMARY KEY,username TEXT,action TEXT,details TEXT,created_at TEXT);
    CREATE TABLE IF NOT EXISTS results(id INTEGER PRIMARY KEY,username TEXT,algorithm TEXT,comparisons INTEGER,swaps INTEGER,created_at TEXT);
    CREATE TABLE IF NOT EXISTS datasets(id INTEGER PRIMARY KEY,name TEXT,data TEXT,created_at TEXT);
    CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY,username TEXT,expires_at TEXT,created_at TEXT);
    CREATE TABLE IF NOT EXISTS assignment_completions(assignment_id INTEGER,username TEXT,completed_at TEXT,
        PRIMARY KEY(assignment_id,username));
    """)
    # Migrations for databases created by v3.0 and earlier.
    if "iterations" not in _columns(c, "users"):
        c.execute("ALTER TABLE users ADD COLUMN iterations INTEGER DEFAULT 120000")
    for col in ("topic", "due"):
        if col not in _columns(c, "assignments"):
            c.execute(f"ALTER TABLE assignments ADD COLUMN {col} TEXT DEFAULT ''")
    # Accounts are provisioned from the environment only. Setting these
    # variables also rotates the password of an existing account, which is
    # how a database created with the old demo credentials is secured.
    teacher_pw = os.environ.get("SMART_DS_TEACHER_PASSWORD") or os.environ.get("SMART_DS_ADMIN_PASSWORD")
    if teacher_pw:
        _upsert_env_user(c, os.environ.get("SMART_DS_TEACHER_USERNAME", "Muhammad Arshad"), "teacher", teacher_pw)
    student_pw = os.environ.get("SMART_DS_STUDENT_PASSWORD")
    if student_pw:
        _upsert_env_user(c, os.environ.get("SMART_DS_STUDENT_USERNAME", "Muhammad Ahmar"), "student", student_pw)
    c.commit()
    c.close()


init_db()


def log(user, action, details=""):
    c = db()
    c.execute("INSERT INTO activity(username,action,details,created_at) VALUES(?,?,?,?)",
              (user, action, details, datetime.datetime.now(datetime.timezone.utc).isoformat()))
    c.commit()
    c.close()


# ----------------------------- request models -----------------------------
class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid")


class Login(StrictModel):
    username: str = Field(min_length=1, max_length=80)
    password: str = Field(min_length=1, max_length=128)
    role: Literal["teacher", "student"] = "student"
    remember: bool = False


class Setup(StrictModel):
    teacher_username: str = Field(min_length=1, max_length=80)
    teacher_password: str = Field(min_length=8, max_length=128)
    student_username: str | None = Field(default=None, max_length=80)
    student_password: str | None = Field(default=None, min_length=8, max_length=128)


class CreateUser(StrictModel):
    username: str = Field(min_length=1, max_length=80)
    password: str = Field(min_length=8, max_length=128)
    role: Literal["teacher", "student"] = "student"


class DataRequest(StrictModel):
    data: list[int] = Field(min_length=0, max_length=500)

    @field_validator("data")
    @classmethod
    def bounded_values(cls, values):
        if any(abs(v) > 1_000_000 for v in values):
            raise ValueError("Values must be between -1,000,000 and 1,000,000.")
        return values


class SortReq(DataRequest):
    algorithm: Literal["bubble", "selection", "insertion", "merge", "quick"]


class SearchReq(DataRequest):
    algorithm: Literal["linear", "binary"]
    target: int


class RaceReq(DataRequest):
    algorithm_a: Literal["bubble", "selection", "insertion", "merge", "quick", "linear", "binary"]
    algorithm_b: Literal["bubble", "selection", "insertion", "merge", "quick", "linear", "binary"]
    target: int | None = None


class Assignment(StrictModel):
    title: str = Field(min_length=1, max_length=200)
    description: str = Field(default="", max_length=2000)
    topic: str = Field(default="", max_length=80)
    due: str = Field(default="", max_length=40)


class Activity(StrictModel):
    action: str = Field(min_length=1, max_length=50, pattern=r"^[A-Za-z0-9 _-]+$")
    details: str = Field(default="", max_length=500)


# ----------------------------- authentication -----------------------------
def _token_hash(token):
    return hashlib.sha256(token.encode()).hexdigest()


def current_user(request: Request):
    """Derive the user from the verified server-side session, never the body."""
    auth = request.headers.get("authorization", "")
    bearer = auth[7:].strip() if auth.lower().startswith("bearer ") else None
    token = bearer or request.cookies.get(SESSION_COOKIE)
    if not token:
        raise HTTPException(401, "Login required")
    # Cookie-authenticated writes require a custom header (CSRF defence);
    # bearer-token API clients are not exposed to CSRF.
    if not bearer and request.method not in ("GET", "HEAD", "OPTIONS"):
        if request.headers.get("x-sdt-request") != "1":
            raise HTTPException(403, "Missing X-SDT-Request header")
    c = db()
    row = c.execute(
        "SELECT u.username, u.role, s.expires_at FROM sessions s "
        "JOIN users u ON u.username = s.username WHERE s.token_hash = ?",
        (_token_hash(token),),
    ).fetchone()
    if row and row["expires_at"] <= datetime.datetime.now(datetime.timezone.utc).isoformat():
        c.execute("DELETE FROM sessions WHERE token_hash = ?", (_token_hash(token),))
        c.commit()
        row = None
    c.close()
    if not row:
        raise HTTPException(401, "Session expired or invalid")
    return {"username": row["username"], "role": row["role"]}


def teacher_user(user=Depends(current_user)):
    if user["role"] != "teacher":
        raise HTTPException(403, "Teacher role required")
    return user


_login_failures = {}


def _check_login_rate(key):
    now = time.time()
    recent = [t for t in _login_failures.get(key, []) if now - t < 300]
    _login_failures[key] = recent
    if len(recent) >= 10:
        raise HTTPException(429, "Too many failed login attempts. Try again in a few minutes.")


@app.get("/api/health")
def health():
    return {"status": "ok", "app": "Smart DS Tutor", "version": VERSION, "algorithms": list(META)}


@app.get("/api/setup/status")
def setup_status():
    c = db()
    count = c.execute("SELECT COUNT(*) FROM users").fetchone()[0]
    c.close()
    return {"needs_setup": count == 0}


@app.post("/api/setup", status_code=201)
def setup(r: Setup):
    """One-time first-run setup: creates the first teacher (and optionally a
    student) account. Refused once any user exists."""
    if bool(r.student_username) != bool(r.student_password):
        raise HTTPException(400, "Provide both student_username and student_password, or neither.")
    c = db()
    if c.execute("SELECT COUNT(*) FROM users").fetchone()[0]:
        c.close()
        raise HTTPException(409, "Setup already completed")
    for username, role, pw in [(r.teacher_username, "teacher", r.teacher_password),
                               (r.student_username, "student", r.student_password)]:
        if username:
            salt, digest = hash_pw(pw)
            c.execute("INSERT INTO users(username,role,salt,password_hash,iterations) VALUES(?,?,?,?,?)",
                      (username, role, salt, digest, PBKDF2_ITERATIONS))
    c.commit()
    c.close()
    return {"ok": True, "teacher": r.teacher_username, "student": r.student_username}


@app.post("/api/login")
def login(r: Login, request: Request, response: Response):
    key = f"{request.client.host if request.client else '?'}:{r.username.lower()}"
    _check_login_rate(key)
    c = db()
    u = c.execute("SELECT * FROM users WHERE username=? AND role=?", (r.username, r.role)).fetchone()
    if u:
        _, digest = hash_pw(r.password, u["salt"], u["iterations"] or 120000)
        ok = hmac.compare_digest(digest, u["password_hash"])
    else:
        hash_pw(r.password)  # keep timing similar for unknown users
        ok = False
    if not ok:
        c.close()
        _login_failures.setdefault(key, []).append(time.time())
        raise HTTPException(401, "Incorrect username, role or password")
    token = secrets.token_urlsafe(32)
    max_age = 30 * 24 * 3600 if r.remember else 12 * 3600
    expires = datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(seconds=max_age)
    c.execute("INSERT INTO sessions(token_hash,username,expires_at,created_at) VALUES(?,?,?,?)",
              (_token_hash(token), r.username, expires.isoformat(),
               datetime.datetime.now(datetime.timezone.utc).isoformat()))
    c.commit()
    c.close()
    response.set_cookie(SESSION_COOKIE, token, max_age=max_age, httponly=True,
                        samesite="lax", secure=os.environ.get("SMART_DS_COOKIE_SECURE") == "1",
                        path="/")
    log(r.username, "login", r.role)
    return {"ok": True, "username": r.username, "role": r.role, "token": token,
            "token_type": "bearer", "expires_at": expires.isoformat()}


@app.post("/api/logout")
def logout(request: Request, response: Response, user=Depends(current_user)):
    auth = request.headers.get("authorization", "")
    token = auth[7:].strip() if auth.lower().startswith("bearer ") else request.cookies.get(SESSION_COOKIE)
    if token:
        c = db()
        c.execute("DELETE FROM sessions WHERE token_hash=?", (_token_hash(token),))
        c.commit()
        c.close()
    response.delete_cookie(SESSION_COOKIE, path="/")
    return {"ok": True}


@app.get("/api/me")
def me(user=Depends(current_user)):
    return user


@app.get("/api/users")
def list_users(user=Depends(teacher_user)):
    c = db()
    rows = [dict(x) for x in c.execute("SELECT username, role FROM users ORDER BY role, username")]
    c.close()
    return rows


@app.post("/api/users", status_code=201)
def create_user(r: CreateUser, user=Depends(teacher_user)):
    salt, digest = hash_pw(r.password)
    c = db()
    try:
        c.execute("INSERT INTO users(username,role,salt,password_hash,iterations) VALUES(?,?,?,?,?)",
                  (r.username, r.role, salt, digest, PBKDF2_ITERATIONS))
        c.commit()
    except sqlite3.IntegrityError:
        raise HTTPException(409, "Username already exists")
    finally:
        c.close()
    log(user["username"], "user_created", f"{r.username} ({r.role})")
    return {"ok": True, "username": r.username, "role": r.role}


# ----------------------------- learning APIs -----------------------------
@app.post("/api/sort")
def sort(r: SortReq, user=Depends(current_user)):
    res = SORTS[r.algorithm](r.data)
    name, tc, sc = META[r.algorithm]
    c = db()
    c.execute("INSERT INTO results(username,algorithm,comparisons,swaps,created_at) VALUES(?,?,?,?,?)",
              (user["username"], name, res["comparisons"], res["swaps"],
               datetime.datetime.now(datetime.timezone.utc).isoformat()))
    c.commit()
    c.close()
    log(user["username"], "sort", name)
    return {**res, "algorithm": name, "time_complexity": tc, "space_complexity": sc}


@app.post("/api/search")
def search(r: SearchReq, user=Depends(current_user)):
    res = SEARCH[r.algorithm](r.data, r.target)
    name, tc, sc = META[r.algorithm]
    log(user["username"], "search", name)
    return {**res, "algorithm": name, "time_complexity": tc, "space_complexity": sc}


@app.post("/api/race")
def race(r: RaceReq, user=Depends(current_user)):
    def run(key):
        task = "sort" if key in SORTS else "search"
        if key in SORTS:
            res = SORTS[key](r.data)
        else:
            target = r.target if r.target is not None else (r.data[0] if r.data else 0)
            res = SEARCH[key](r.data, target)
        name, tc, sc = META[key]
        return {**res, "algorithm": name, "key": key, "task_type": task,
                "time_complexity": tc, "space_complexity": sc}

    a, b = run(r.algorithm_a), run(r.algorithm_b)
    same_task = a["task_type"] == b["task_type"]
    winner = None
    if same_task:
        winner = r.algorithm_a if a["comparisons"] <= b["comparisons"] else r.algorithm_b
    log(user["username"], "race", f"{r.algorithm_a} vs {r.algorithm_b}")
    return {"a": a, "b": b, "winner": winner,
            "methodology": {
                "input_size": len(r.data),
                "same_input_for_both": True,
                "measured_in": "backend",
                "metric": "comparison count",
                "cross_task_ranking": False,
                "note": ("Both algorithms ran on the same input."
                         if same_task else
                         "Sorting and searching solve different tasks, so no overall winner is declared; "
                         "compare each result within its own task type."),
            }}


# ----------------------------- assignments / activity / results -----------------------------
@app.get("/api/assignments")
def assignments(user=Depends(current_user)):
    c = db()
    rows = []
    for x in c.execute("SELECT * FROM assignments ORDER BY id DESC"):
        row = dict(x)
        row["done"] = bool(c.execute(
            "SELECT 1 FROM assignment_completions WHERE assignment_id=? AND username=?",
            (row["id"], user["username"])).fetchone())
        row["completions"] = c.execute(
            "SELECT COUNT(*) FROM assignment_completions WHERE assignment_id=?",
            (row["id"],)).fetchone()[0]
        rows.append(row)
    c.close()
    return rows


@app.post("/api/assignments", status_code=201)
def add_assignment(r: Assignment, user=Depends(teacher_user)):
    c = db()
    cur = c.execute(
        "INSERT INTO assignments(title,description,topic,due,created_by,created_at) VALUES(?,?,?,?,?,?)",
        (r.title, r.description, r.topic, r.due, user["username"],
         datetime.datetime.now(datetime.timezone.utc).isoformat()))
    c.commit()
    c.close()
    log(user["username"], "assignment_created", r.title)
    return {"ok": True, "id": cur.lastrowid, "created_by": user["username"]}


@app.delete("/api/assignments/{assignment_id}")
def delete_assignment(assignment_id: int, user=Depends(teacher_user)):
    c = db()
    cur = c.execute("DELETE FROM assignments WHERE id=?", (assignment_id,))
    c.execute("DELETE FROM assignment_completions WHERE assignment_id=?", (assignment_id,))
    c.commit()
    c.close()
    if not cur.rowcount:
        raise HTTPException(404, "Assignment not found")
    log(user["username"], "assignment_deleted", str(assignment_id))
    return {"ok": True}


@app.post("/api/assignments/{assignment_id}/complete")
def complete_assignment(assignment_id: int, user=Depends(current_user)):
    if user["role"] != "student":
        raise HTTPException(403, "Only students complete assignments")
    c = db()
    if not c.execute("SELECT 1 FROM assignments WHERE id=?", (assignment_id,)).fetchone():
        c.close()
        raise HTTPException(404, "Assignment not found")
    c.execute("INSERT OR IGNORE INTO assignment_completions(assignment_id,username,completed_at) VALUES(?,?,?)",
              (assignment_id, user["username"], datetime.datetime.now(datetime.timezone.utc).isoformat()))
    c.commit()
    c.close()
    log(user["username"], "assignment_completed", str(assignment_id))
    return {"ok": True}


@app.post("/api/activity", status_code=201)
def add_activity(r: Activity, user=Depends(current_user)):
    log(user["username"], r.action, r.details)
    return {"ok": True, "username": user["username"]}


@app.get("/api/activity")
def activity(user=Depends(current_user)):
    c = db()
    if user["role"] == "teacher":
        rows = [dict(x) for x in c.execute("SELECT * FROM activity ORDER BY id DESC LIMIT 200")]
    else:
        rows = [dict(x) for x in c.execute(
            "SELECT * FROM activity WHERE username=? ORDER BY id DESC LIMIT 200", (user["username"],))]
    c.close()
    return rows


@app.get("/api/results")
def results(user=Depends(current_user)):
    c = db()
    if user["role"] == "teacher":
        rows = [dict(x) for x in c.execute("SELECT * FROM results ORDER BY id DESC LIMIT 200")]
    else:
        rows = [dict(x) for x in c.execute(
            "SELECT * FROM results WHERE username=? ORDER BY id DESC LIMIT 200", (user["username"],))]
    c.close()
    return rows


if (BASE / "frontend").is_dir():
    app.mount("/frontend", StaticFiles(directory=BASE / "frontend"), name="frontend")


@app.get("/")
def home():
    return FileResponse(BASE / "frontend/index.html")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)
