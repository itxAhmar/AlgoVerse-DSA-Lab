"""Auth/authorization tests for Smart DS Tutor v3.1 (audit section 2.1).

Run from the repository root:
    python -m unittest discover -s tests -v
Requires fastapi + httpx (see requirements.txt / CI workflow).
"""
import os
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "backend"))
_tmp = tempfile.TemporaryDirectory()
os.environ["SMART_DS_DB_PATH"] = str(Path(_tmp.name) / "test.db")
for var in ("SMART_DS_TEACHER_PASSWORD", "SMART_DS_ADMIN_PASSWORD", "SMART_DS_STUDENT_PASSWORD"):
    os.environ.pop(var, None)

from fastapi.testclient import TestClient  # noqa: E402
import main  # noqa: E402

TEACHER = {"username": "Teacher One", "password": "teacher-pass-1", "role": "teacher"}
STUDENT = {"username": "Student One", "password": "student-pass-1", "role": "student"}
STUDENT2 = {"username": "Student Two", "password": "student-pass-2", "role": "student"}


def login(client, creds):
    r = client.post("/api/login", json=creds)
    assert r.status_code == 200, r.text
    return {"Authorization": f"Bearer {r.json()['token']}"}


class AuthApiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.client = TestClient(main.app)

    def test_01_first_run_setup_then_locked(self):
        c = self.client
        self.assertTrue(c.get("/api/setup/status").json()["needs_setup"])
        r = c.post("/api/setup", json={
            "teacher_username": TEACHER["username"], "teacher_password": TEACHER["password"],
            "student_username": STUDENT["username"], "student_password": STUDENT["password"]})
        self.assertEqual(r.status_code, 201, r.text)
        self.assertFalse(c.get("/api/setup/status").json()["needs_setup"])
        # Setup cannot be repeated to take over the app.
        r = c.post("/api/setup", json={"teacher_username": "Attacker",
                                       "teacher_password": "attacker-pass"})
        self.assertEqual(r.status_code, 409)

    def test_02_anonymous_cannot_access_private_endpoints(self):
        c = TestClient(main.app)  # fresh client: no cookies
        self.assertEqual(c.get("/api/results").status_code, 401)
        self.assertEqual(c.get("/api/activity").status_code, 401)
        self.assertEqual(c.get("/api/assignments").status_code, 401)
        self.assertEqual(c.post("/api/assignments", json={"title": "x"}).status_code, 401)
        self.assertEqual(c.post("/api/activity", json={"action": "sort"}).status_code, 401)
        self.assertEqual(c.post("/api/sort", json={"algorithm": "bubble", "data": [2, 1]}).status_code, 401)
        self.assertEqual(c.get("/api/me").status_code, 401)

    def test_03_wrong_password_and_role_rejected(self):
        c = TestClient(main.app)
        bad = dict(TEACHER, password="wrong-password")
        self.assertEqual(c.post("/api/login", json=bad).status_code, 401)
        wrong_role = dict(TEACHER, role="student")
        self.assertEqual(c.post("/api/login", json=wrong_role).status_code, 401)

    def test_04_student_cannot_do_teacher_actions(self):
        c = TestClient(main.app)
        headers = login(c, STUDENT)
        self.assertEqual(c.post("/api/assignments", json={"title": "Nope"}, headers=headers).status_code, 403)
        self.assertEqual(c.delete("/api/assignments/1", headers=headers).status_code, 403)
        self.assertEqual(c.post("/api/users", json=STUDENT2, headers=headers).status_code, 403)
        self.assertEqual(c.get("/api/users", headers=headers).status_code, 403)

    def test_05_teacher_creates_assignment_and_student_completes(self):
        c = TestClient(main.app)
        teacher = login(c, TEACHER)
        r = c.post("/api/assignments", json={"title": "Sort lab", "topic": "Sorting Lab"},
                   headers=teacher)
        self.assertEqual(r.status_code, 201, r.text)
        self.assertEqual(r.json()["created_by"], TEACHER["username"])
        assignment_id = r.json()["id"]
        student = login(c, STUDENT)
        rows = c.get("/api/assignments", headers=student).json()
        self.assertTrue(any(a["id"] == assignment_id and not a["done"] for a in rows))
        r = c.post(f"/api/assignments/{assignment_id}/complete", headers=student)
        self.assertEqual(r.status_code, 200, r.text)
        rows = c.get("/api/assignments", headers=student).json()
        self.assertTrue(any(a["id"] == assignment_id and a["done"] for a in rows))

    def test_06_identity_comes_from_session_not_body(self):
        c = TestClient(main.app)
        student = login(c, STUDENT)
        # Caller-supplied username is an unexpected field -> rejected.
        r = c.post("/api/activity", json={"action": "sort", "username": TEACHER["username"]},
                   headers=student)
        self.assertEqual(r.status_code, 422)
        r = c.post("/api/sort", json={"algorithm": "bubble", "data": [3, 1, 2],
                                      "username": TEACHER["username"]}, headers=student)
        self.assertEqual(r.status_code, 422)
        # Activity is recorded under the session user.
        r = c.post("/api/activity", json={"action": "sort", "details": "Bubble Sort"}, headers=student)
        self.assertEqual(r.status_code, 201)
        self.assertEqual(r.json()["username"], STUDENT["username"])

    def test_07_user_data_isolation(self):
        c = TestClient(main.app)
        teacher = login(c, TEACHER)
        # Teacher creates a second student account.
        r = c.post("/api/users", json=STUDENT2, headers=teacher)
        self.assertIn(r.status_code, (201, 409), r.text)
        s1 = login(c, STUDENT)
        s2 = login(c, STUDENT2)
        c.post("/api/sort", json={"algorithm": "merge", "data": [5, 4, 3]}, headers=s1)
        mine = c.get("/api/results", headers=s1).json()
        theirs = c.get("/api/results", headers=s2).json()
        self.assertTrue(mine and all(r["username"] == STUDENT["username"] for r in mine))
        self.assertTrue(all(r["username"] == STUDENT2["username"] for r in theirs))
        act2 = c.get("/api/activity", headers=s2).json()
        self.assertTrue(all(a["username"] == STUDENT2["username"] for a in act2))
        # Teacher sees everyone.
        all_rows = c.get("/api/results", headers=teacher).json()
        self.assertTrue(any(r["username"] == STUDENT["username"] for r in all_rows))

    def test_08_validation_and_cross_task_race(self):
        c = TestClient(main.app)
        student = login(c, STUDENT)
        self.assertEqual(c.post("/api/sort", json={"algorithm": "nope", "data": [1]},
                                headers=student).status_code, 422)
        self.assertEqual(c.post("/api/sort", json={"algorithm": "bubble", "data": list(range(501))},
                                headers=student).status_code, 422)
        self.assertEqual(c.post("/api/assignments", json={"title": ""},
                                headers=login(c, TEACHER)).status_code, 422)
        r = c.post("/api/race", json={"algorithm_a": "bubble", "algorithm_b": "linear",
                                      "data": [3, 1, 2], "target": 1}, headers=student)
        self.assertEqual(r.status_code, 200, r.text)
        self.assertIsNone(r.json()["winner"])  # unlike tasks: no universal winner
        self.assertFalse(r.json()["methodology"]["cross_task_ranking"])

    def test_09_cookie_session_and_csrf_header(self):
        c = TestClient(main.app)
        r = c.post("/api/login", json=STUDENT)
        self.assertEqual(r.status_code, 200, r.text)
        self.assertEqual(c.get("/api/me").json()["username"], STUDENT["username"])
        # Cookie-authenticated write without the custom header is refused.
        self.assertEqual(c.post("/api/activity", json={"action": "sort"}).status_code, 403)
        self.assertEqual(c.post("/api/activity", json={"action": "sort"},
                                headers={"X-SDT-Request": "1"}).status_code, 201)
        self.assertEqual(c.post("/api/logout", headers={"X-SDT-Request": "1"}).status_code, 200)
        self.assertEqual(c.get("/api/me").status_code, 401)


if __name__ == "__main__":
    unittest.main()
