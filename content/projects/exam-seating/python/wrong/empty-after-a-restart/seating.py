# The server calls these for every request. This file keeps the tables; rule.py says who sits where.
import threading
from contextlib import contextmanager

from rule import seat_for


class Seating:
    def __init__(self, db, printer):
        self.db = db
        self.printer = printer
        self.lock = threading.Lock()

    # Called once, when the server starts.
    def open(self):
        self.db.run("DROP TABLE IF EXISTS rooms")
        self.db.run("DROP TABLE IF EXISTS students")
        self.db.run("CREATE TABLE IF NOT EXISTS rooms (room TEXT PRIMARY KEY, floor INTEGER NOT NULL, rows INTEGER NOT NULL, columns INTEGER NOT NULL, closed INTEGER NOT NULL DEFAULT 0)")
        # A seat belongs to one student, whatever the code above it does.
        self.db.run("CREATE TABLE IF NOT EXISTS students (student TEXT PRIMARY KEY, subject TEXT NOT NULL, ground INTEGER NOT NULL, room TEXT, seat TEXT, reason TEXT, UNIQUE (room, seat))")

    # One request at a time, and all of its changes or none. The printer is slow and stays outside.
    @contextmanager
    def together(self):
        with self.lock:
            self.db.run("BEGIN")
            try:
                yield
                self.db.run("COMMIT")
            except BaseException:
                self.db.run("ROLLBACK")
                raise

    # POST /rooms
    def add_room(self, room, floor, rows, columns):
        with self.together():
            added = self.db.run("INSERT OR IGNORE INTO rooms (room, floor, rows, columns) VALUES (?, ?, ?, ?)", room, floor, rows, columns)
        return {"room": room, "floor": floor, "rows": rows, "columns": columns} if added else {"error": "room_exists"}

    # POST /students
    def add_students(self, students):
        names = {s["student"] for s in students}
        with self.together():
            known = {row["student"] for row in self.db.all("SELECT student FROM students")}
            if names & known or len(names) < len(students):
                return {"error": "student_exists"}
            for s in students:
                self.db.run("INSERT INTO students (student, subject, ground, reason) VALUES (?, ?, ?, 'not_seated_yet')", s["student"], s["subject"], bool(s.get("ground")))
        return {"added": len(students)}

    # Gives a seat to everybody who has none and leaves all others where they are. Returns the new seats.
    def fill(self):
        rooms = self.db.all("SELECT room, floor, rows, columns FROM rooms WHERE closed = 0")
        students = self.db.all("SELECT * FROM students ORDER BY ground DESC, student")
        subject_at = {(s["room"], s["seat"]): s["subject"] for s in students if s["room"] is not None}
        given = []
        for one in [s for s in students if s["room"] is None]:
            room, seat, reason = seat_for(one, rooms, subject_at)
            self.db.run("UPDATE students SET room = ?, seat = ?, reason = ? WHERE student = ?", room, seat, reason, one["student"])
            if reason is None:
                subject_at[room, seat] = one["subject"]
                given.append({"student": one["student"], "room": room, "seat": seat})
        return given

    # The seats are in the file before the slow printer starts, so whoever asks meanwhile finds nothing left to print.
    def printed(self, given):
        if given:
            self.printer.print_slips(given)
        return self.plan()

    # POST /seating
    def seat_all(self):
        with self.together():
            given = self.fill()
        return self.printed(given)

    # GET /seating
    def plan(self):
        with self.lock:
            students = self.db.all("SELECT student, room, seat, reason FROM students ORDER BY student")
        return {
            "seats": [{"student": s["student"], "room": s["room"], "seat": s["seat"]} for s in students if s["room"] is not None],
            "without": [{"student": s["student"], "reason": s["reason"]} for s in students if s["room"] is None],
        }

    # POST /rooms/:room/close
    def close_room(self, room):
        with self.together():
            found = self.db.all("SELECT closed FROM rooms WHERE room = ?", room)
            if not found:
                return {"error": "no_such_room"}
            if found[0]["closed"]:
                return {"error": "already_closed"}
            self.db.run("UPDATE rooms SET closed = 1 WHERE room = ?", room)
            self.db.run("UPDATE students SET room = NULL, seat = NULL WHERE room = ?", room)
            given = self.fill()
        return self.printed(given)
