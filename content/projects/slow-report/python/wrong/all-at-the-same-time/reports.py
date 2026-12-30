# The monthly reports. server.py calls this for every request.
import threading
from concurrent.futures import Future, ThreadPoolExecutor

IN_ONE_READ = 50


# Whole numbers: what stands after the point is cut off. Nobody had a test: None.
def average_of(marks):
    return sum(marks) // len(marks) if marks else None


def marks_of(rows):
    return [r["marks"] for r in rows if r["marks"] is not None]


class Reports:
    def __init__(self, register):
        self.register = register  # students(batch), day(id, day), month(ids, month), save(id, day, marks)
        # Futures, not reports: whoever comes while one is being made waits for the same one.
        self.kept = {}  # (batch, month) -> the future of a report
        self.lock = threading.Lock()

    # GET /reports/:batch/:month, with a month like "2026-07"
    def report(self, batch, month):
        key = (batch, month)
        with self.lock:
            report = self.kept.get(key)
            mine = report is None
            if mine:
                report = self.kept[key] = Future()
        if mine:
            self.fill(report, key)
        return report.result()

    # Makes the report that others may be waiting for already.
    def fill(self, report, key):
        try:
            report.set_result(self.make(*key))
        except Exception as error:
            report.set_exception(error)
        # An error is an answer for those who wait now, not for tomorrow. By then the place may hold a newer report.
        if report.exception() or "error" in report.result():
            with self.lock:
                if self.kept.get(key) is report:
                    del self.kept[key]

    def make(self, batch, month):
        students = self.register.students(batch)
        if students is None:
            return {"error": "no_such_batch"}
        rows = {student["id"]: [] for student in students}
        ids = list(rows)
        # One read after the other: the register belongs to everybody.
        parts = [ids[i : i + IN_ONE_READ] for i in range(0, len(ids), IN_ONE_READ)]
        with ThreadPoolExecutor(max_workers=len(parts)) as pool:
            for part in pool.map(lambda part: self.register.month(part, month), parts):
                for row in part:
                    rows[row["student"]].append(row)
        return self.write(batch, month, [(student["name"], rows[student["id"]]) for student in students])

    # The numbers. `students` is [(name, rows)].
    def write(self, batch, month, students):
        lines = []
        for name, rows in students:
            marks = marks_of(rows)
            lines.append({"name": name, "present": sum(r["present"] for r in rows), "average": average_of(marks), "best": max(marks, default=None)})
        return {"batch": batch, "month": month, "average": average_of([m for _, rows in students for m in marks_of(rows)]), "students": lines}

    # POST /marks/:batch
    def mark(self, batch, student, day, marks):
        self.register.save(student, day, marks)
        # After the write, or a report made meanwhile would keep the old marks. `day` is "2026-07-05".
        with self.lock:
            self.kept.pop((batch, day[:7]), None)
        return {}
