# The monthly reports. server.py calls this for every request.
from concurrent.futures import ThreadPoolExecutor


def days_of(month):
    return [f"{month}-{d:02}" for d in range(1, 32)]


# Whole numbers: what stands after the point is cut off. Nobody had a test: None.
def average_of(marks):
    return sum(marks) // len(marks) if marks else None


def marks_of(rows):
    return [r["marks"] for r in rows if r["marks"] is not None]


class Reports:
    def __init__(self, register):
        self.register = register  # students(batch), day(id, day), month(ids, month), save(id, day, marks)
        self.kept = {}  # batch -> its report

    # GET /reports/:batch/:month, with a month like "2026-07"
    def report(self, batch, month):
        if batch in self.kept:
            return self.kept[batch]
        students = self.register.students(batch)
        if students is None:
            return {"error": "no_such_batch"}
        with ThreadPoolExecutor(max_workers=len(students)) as pool:
            rows = list(pool.map(lambda student: self.rows_of(student["id"], month), students))
        report = self.write(batch, month, [(student["name"], rows[i]) for i, student in enumerate(students)])
        self.kept[batch] = report
        return report

    # Every day of the month that is written down for a student: [{"present", "marks"}]
    def rows_of(self, id, month):
        rows = [self.register.day(id, day) for day in days_of(month)]
        return [row for row in rows if row is not None]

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
        return {}
