# This is the file you change. server.py calls it for every request.

LEASE = 30_000
TRIES = 5
FIRST_WAIT = 10_000


class Queue:
    def __init__(self, now, db):
        self.now = now
        self.db = db

    # Called once, when the server starts.
    def open(self):
        # ready: from when it may be taken. until: the end of the lease. died: when it went to the dead list.
        self.db.run("""CREATE TABLE IF NOT EXISTS jobs (
            id INTEGER PRIMARY KEY, what TEXT NOT NULL, priority INTEGER NOT NULL, ready INTEGER NOT NULL,
            state TEXT NOT NULL DEFAULT 'waiting', tries INTEGER NOT NULL DEFAULT 0, worker TEXT, until INTEGER, died INTEGER)""")
        self.db.run("UPDATE jobs SET state = 'waiting', worker = NULL WHERE state = 'taken'")

    # Nobody runs at the end of a lease, so every request first writes down which ones are over.
    def end_leases(self):
        self.db.run(
            "UPDATE jobs SET state = iif(tries >= ?, 'dead', 'waiting'), died = until, worker = NULL WHERE state = 'taken' AND until <= ?",
            TRIES, self.now(),
        )

    # POST /jobs. `after` is in milliseconds, 0 when nobody gave it.
    def add(self, what, priority, after):
        return self.db.all("INSERT INTO jobs (what, priority, ready) VALUES (?, ?, ?) RETURNING id AS job", what, priority, self.now() + after)[0]

    # POST /take
    def take(self, worker):
        self.end_leases()
        now = self.now()
        # The look and the mark are one statement: the database lets nobody in between.
        rows = self.db.all(
            """UPDATE jobs SET state = 'taken', tries = tries + 1, worker = ?, until = ?
            WHERE id = (SELECT id FROM jobs WHERE state = 'waiting' AND ready <= ? ORDER BY priority DESC, id LIMIT 1)
            RETURNING id AS job, what, tries AS try, until""",
            worker, now + LEASE, now,
        )
        return rows[0] if rows else None

    # POST /jobs/:id/done
    def done(self, id, worker):
        self.end_leases()
        rows = self.db.all("UPDATE jobs SET state = 'done' WHERE id = ? AND state = 'taken' AND worker = ? RETURNING id AS job, state", id, worker)
        return rows[0] if rows else self.why_not(id)

    # POST /jobs/:id/failed
    def failed(self, id, worker):
        self.end_leases()
        now = self.now()
        # 10 s after the first try, and twice as long after each one more.
        rows = self.db.all(
            """UPDATE jobs SET state = iif(tries >= ?, 'dead', 'waiting'), ready = ? + ? * (1 << (tries - 1)), died = ?, worker = NULL
            WHERE id = ? AND state = 'taken' AND worker = ? RETURNING id AS job, state""",
            TRIES, now, FIRST_WAIT, now, id, worker,
        )
        return rows[0] if rows else self.why_not(id)

    def why_not(self, id):
        rows = self.db.all("SELECT id FROM jobs WHERE id = ?", id)
        return {"error": "not_yours" if rows else "no_such_job"}

    # GET /jobs/:id
    def job(self, id):
        self.end_leases()
        rows = self.db.all("SELECT id AS job, what, priority, state, tries FROM jobs WHERE id = ?", id)
        return rows[0] if rows else {"error": "no_such_job"}

    # GET /dead
    def dead(self):
        self.end_leases()
        return [row["id"] for row in self.db.all("SELECT id FROM jobs WHERE state = 'dead' ORDER BY died, id")]
