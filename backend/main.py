"""Smart DS Tutor backend - FastAPI + SQLite. Built by Muhammad Ahmar."""
import hashlib, hmac, os, secrets, sqlite3, datetime
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from Algorithms.bubble_sort import bubble_sort
from Algorithms.selection_sort import selection_sort
from Algorithms.insertion_sort import insertion_sort
from Algorithms.merge_sort import merge_sort
from Algorithms.quick_sort import quick_sort
from Algorithms.linear_search import linear_search
from Algorithms.binary_search import binary_search

BASE=Path(__file__).resolve().parent.parent
DB=BASE/"database.db"
app=FastAPI(title="Smart DS Tutor", version="1.0.0")
SORTS={"bubble":bubble_sort,"selection":selection_sort,"insertion":insertion_sort,"merge":merge_sort,"quick":quick_sort}
SEARCH={"linear":linear_search,"binary":binary_search}
META={"bubble":("Bubble Sort","O(n^2)","O(1)"),"selection":("Selection Sort","O(n^2)","O(1)"),"insertion":("Insertion Sort","O(n^2)","O(1)"),"merge":("Merge Sort","O(n log n)","O(n)"),"quick":("Quick Sort","O(n log n)","O(log n)"),"linear":("Linear Search","O(n)","O(1)"),"binary":("Binary Search","O(log n)","O(1)")}

def db():
    c=sqlite3.connect(DB); c.row_factory=sqlite3.Row; return c
def hash_pw(pw,salt=None):
    salt=salt or secrets.token_hex(16)
    return salt, hashlib.pbkdf2_hmac("sha256",pw.encode(),bytes.fromhex(salt),120000).hex()
def init_db():
    c=db()
    c.executescript("""
    CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY,username TEXT UNIQUE,role TEXT,salt TEXT,password_hash TEXT);
    CREATE TABLE IF NOT EXISTS assignments(id INTEGER PRIMARY KEY,title TEXT,description TEXT,created_by TEXT,created_at TEXT);
    CREATE TABLE IF NOT EXISTS activity(id INTEGER PRIMARY KEY,username TEXT,action TEXT,details TEXT,created_at TEXT);
    CREATE TABLE IF NOT EXISTS results(id INTEGER PRIMARY KEY,username TEXT,algorithm TEXT,comparisons INTEGER,swaps INTEGER,created_at TEXT);
    CREATE TABLE IF NOT EXISTS datasets(id INTEGER PRIMARY KEY,name TEXT,data TEXT,created_at TEXT);
    """)
    for user,role,pw in [("Muhammad Arshad","teacher","teacher123"),("Muhammad Ahmar","student","student123")]:
        if not c.execute("SELECT 1 FROM users WHERE username=?",(user,)).fetchone():
            salt,h=hash_pw(pw); c.execute("INSERT INTO users(username,role,salt,password_hash) VALUES(?,?,?,?)",(user,role,salt,h))
    c.commit(); c.close()
init_db()
def log(user,action,details=""):
    c=db(); c.execute("INSERT INTO activity(username,action,details,created_at) VALUES(?,?,?,?)",(user,action,details,datetime.datetime.now().isoformat())); c.commit(); c.close()

class Login(BaseModel): username:str; password:str; role:str="student"
class SortReq(BaseModel): algorithm:str; data:list[int]; username:str="Muhammad Ahmar"
class SearchReq(BaseModel): algorithm:str; data:list[int]; target:int; username:str="Muhammad Ahmar"
class RaceReq(BaseModel): algorithm_a:str; algorithm_b:str; data:list[int]; username:str="Muhammad Ahmar"
class Assignment(BaseModel): title:str; description:str=""; created_by:str="Muhammad Arshad"
class Activity(BaseModel): username:str; action:str; details:str=""

@app.get("/api/health")
def health(): return {"status":"ok","app":"Smart DS Tutor","algorithms":list(META)}
@app.post("/api/login")
def login(r:Login):
    c=db(); u=c.execute("SELECT * FROM users WHERE username=? AND role=?",(r.username,r.role)).fetchone(); c.close()
    if not u: raise HTTPException(401,"User not found")
    _,h=hash_pw(r.password,u["salt"])
    if not hmac.compare_digest(h,u["password_hash"]): raise HTTPException(401,"Incorrect password")
    log(r.username,"login",r.role); return {"ok":True,"username":r.username,"role":r.role}
@app.post("/api/sort")
def sort(r:SortReq):
    if r.algorithm not in SORTS: raise HTTPException(400,"Unknown algorithm")
    res=SORTS[r.algorithm](r.data); name,tc,sc=META[r.algorithm]
    c=db(); c.execute("INSERT INTO results(username,algorithm,comparisons,swaps,created_at) VALUES(?,?,?,?,?)",(r.username,name,res["comparisons"],res["swaps"],datetime.datetime.now().isoformat())); c.commit(); c.close()
    log(r.username,"sort",name); return {**res,"algorithm":name,"time_complexity":tc,"space_complexity":sc}
@app.post("/api/search")
def search(r:SearchReq):
    if r.algorithm not in SEARCH: raise HTTPException(400,"Unknown algorithm")
    res=SEARCH[r.algorithm](r.data,r.target); name,tc,sc=META[r.algorithm]
    log(r.username,"search",name); return {**res,"algorithm":name,"time_complexity":tc,"space_complexity":sc}
@app.post("/api/race")
def race(r:RaceReq):
    def run(k):
        if k in SORTS: return SORTS[k](r.data)
        if k in SEARCH: return SEARCH[k](r.data, r.data[0] if r.data else 0)
        raise HTTPException(400,"Unknown algorithm")
    a,b=run(r.algorithm_a),run(r.algorithm_b)
    winner=r.algorithm_a if a["comparisons"]<=b["comparisons"] else r.algorithm_b
    log(r.username,"race",f"{r.algorithm_a} vs {r.algorithm_b}")
    return {"a":{**a,"algorithm":META[r.algorithm_a][0],"time_complexity":META[r.algorithm_a][1],"space_complexity":META[r.algorithm_a][2]},
            "b":{**b,"algorithm":META[r.algorithm_b][0],"time_complexity":META[r.algorithm_b][1],"space_complexity":META[r.algorithm_b][2]},"winner":winner}
@app.get("/api/assignments")
def assignments():
    c=db(); rows=[dict(x) for x in c.execute("SELECT * FROM assignments ORDER BY id DESC")]; c.close(); return rows
@app.post("/api/assignments")
def add_assignment(r:Assignment):
    c=db(); cur=c.execute("INSERT INTO assignments(title,description,created_by,created_at) VALUES(?,?,?,?)",(r.title,r.description,r.created_by,datetime.datetime.now().isoformat())); c.commit(); c.close()
    log(r.created_by,"assignment_created",r.title); return {"ok":True,"id":cur.lastrowid}
@app.post("/api/activity")
def add_activity(r:Activity): log(r.username,r.action,r.details); return {"ok":True}
@app.get("/api/activity")
def activity():
    c=db(); rows=[dict(x) for x in c.execute("SELECT * FROM activity ORDER BY id DESC LIMIT 200")]; c.close(); return rows
@app.get("/api/results")
def results():
    c=db(); rows=[dict(x) for x in c.execute("SELECT * FROM results ORDER BY id DESC LIMIT 200")]; c.close(); return rows

app.mount("/frontend", StaticFiles(directory=BASE/"frontend"), name="frontend")
@app.get("/")
def home(): return FileResponse(BASE/"frontend/index.html")
if __name__=="__main__":
    import uvicorn; uvicorn.run(app,host="127.0.0.1",port=8000)
