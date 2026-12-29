# This is the file you change. server.py calls it for every request.


class Queue:
    def __init__(self, now, db):
        self.now = now  # now() is the time in milliseconds; the checks move it
        self.db = db  # db.run(sql, *values) and db.all(sql, *values)

    # Called once, when the server starts.
    def open(self):
        self.db.run("CREATE TABLE IF NOT EXISTS jobs (id INTEGER PRIMARY KEY, what TEXT NOT NULL)")

    # POST /jobs. `after` is in milliseconds, 0 when nobody gave it. Gives {"job"}.
    def add(self, what, priority, after):
        rows = self.db.all("INSERT INTO jobs (what) VALUES (?) RETURNING id", what)
        return {"job": rows[0]["id"]}

    # POST /take. Gives {"job", "what", "try", "until"}, or None when there is nothing to do.
    def take(self, worker):
        rows = self.db.all("SELECT id, what FROM jobs ORDER BY id LIMIT 1")
        return {"job": rows[0]["id"], "what": rows[0]["what"], "try": 1, "until": self.now()} if rows else None

    # POST /jobs/:id/done. Gives {"job", "state"} or {"error"}.
    def done(self, id, worker):
        return {"error": "no_such_job"}

    # POST /jobs/:id/failed. Gives {"job", "state"} or {"error"}.
    def failed(self, id, worker):
        return {"error": "no_such_job"}

    # GET /jobs/:id. Gives {"job", "what", "priority", "state", "tries"} or {"error"}.
    def job(self, id):
        return {"error": "no_such_job"}

    # GET /dead. Gives a list of ids.
    def dead(self):
        return []
