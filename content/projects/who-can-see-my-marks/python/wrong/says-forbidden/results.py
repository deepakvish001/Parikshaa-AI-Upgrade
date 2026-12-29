# Who may see a result, and who may change it. server.py calls this for every request.

# What each role may change in a result it can see.
MAY_CHANGE = {"student": set(), "teacher": {"marks", "note"}, "office": {"published"}}
# What a student is shown, and what the staff is: named fields, so that a new one is hidden until somebody adds it here.
FOR_STUDENTS = ["id", "student", "subject", "marks"]
FOR_STAFF = [*FOR_STUDENTS, "published", "note"]


class Results:
    def __init__(self, data):
        self.data = data

    # The one place that says who sees what. Every way to a result goes through it.
    def sees(self, who, result):
        if who["role"] == "office":
            return True
        if who["role"] == "teacher":
            return result["subject"] in who["subjects"]
        return result["student"] == who["id"] and result["published"]

    # What a person is shown of a result they may see.
    def shown(self, who, result):
        return {name: result[name] for name in (FOR_STUDENTS if who["role"] == "student" else FOR_STAFF)}

    # A result this person may see. One they may not is as if it were not there.
    def find(self, who, id):
        result = self.data.one(id)
        return result if result is not None and self.sees(who, result) else None

    # GET /results, with ?student= and ?subject= if they were asked for (else None).
    def list(self, who, student, subject):
        results = [r for r in self.data.all() if self.sees(who, r)]
        results = [r for r in results if student is None or r["student"] == student]
        results = [r for r in results if subject is None or r["subject"] == subject]
        return {"results": [self.shown(who, r) for r in results], "total": len(results)}

    # GET /results/:id
    def one(self, who, id):
        result = self.find(who, id)
        if result is None:
            return {"error": "no_such_result" if self.data.one(id) is None else "not_allowed"}
        return self.shown(who, result)

    # PATCH /results/:id. `fields` is the body as it came.
    def change(self, who, id, fields):
        if self.find(who, id) is None:
            return {"error": "no_such_result" if self.data.one(id) is None else "not_allowed"}
        if not fields or not set(fields) <= MAY_CHANGE[who["role"]]:
            return {"error": "not_allowed"}
        return self.shown(who, self.data.change(id, fields))
