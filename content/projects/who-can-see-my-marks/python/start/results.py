# Who may see a result, and who may change it. server.py calls this for every request.


class Results:
    def __init__(self, data):
        self.data = data  # data.all(), data.one(id), data.change(id, fields)

    # GET /results, with ?student= and ?subject= if they were asked for (else None).
    # `who` is {"id", "role", "subjects"}: role is "student", "teacher" or "office"; subjects are a teacher's.
    def list(self, who, student, subject):
        everything = self.data.all()
        wanted = student or (who["id"] if who["role"] == "student" else None)
        results = [r for r in everything if wanted is None or r["student"] == wanted]
        results = [r for r in results if subject is None or r["subject"] == subject]
        if who["role"] == "teacher" and student is None:
            results = [r for r in results if r["subject"] in who["subjects"]]
        return {"results": results, "total": len(everything)}

    # GET /results/:id
    def one(self, who, id):
        result = self.data.one(id)
        if result is None:
            return {"error": "no_such_result"}
        return result

    # PATCH /results/:id. `fields` is the body as it came.
    def change(self, who, id, fields):
        result = self.data.one(id)
        if result is None:
            return {"error": "no_such_result"}
        if who["role"] == "student":
            return {"error": "not_allowed"}
        return self.data.change(id, fields)
