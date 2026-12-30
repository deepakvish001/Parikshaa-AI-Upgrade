# This is the file you change. server.py calls it for every request.
import json
import sys

OPEN_FOR = 30 * 60 * 1000


class Agent:
    def __init__(self, model, tools, db, now):
        self.model = model
        self.tools = tools
        self.db = db
        self.now = now

    # Called once, when the server starts.
    def open(self):
        # The whole conversation is in the file: a person may answer long after this program was started again.
        self.db.run("CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, messages TEXT NOT NULL, state TEXT NOT NULL, answer TEXT)")
        self.db.run("CREATE TABLE IF NOT EXISTS approvals (id INTEGER PRIMARY KEY, task INTEGER NOT NULL, tool TEXT NOT NULL, args TEXT NOT NULL, until INTEGER NOT NULL, state TEXT NOT NULL DEFAULT 'open', by TEXT)")

    # POST /tasks
    def start(self, text):
        messages = [{"role": "user", "text": text}]
        [task] = self.db.all("INSERT INTO tasks (messages, state) VALUES (?, 'working') RETURNING id", json.dumps(messages))
        return self.go_on(task["id"], messages)

    def save(self, id, messages, state, answer=None):
        self.db.run("UPDATE tasks SET messages = ?, state = ?, answer = ? WHERE id = ?", json.dumps(messages), state, answer, id)

    # Until the model has said its answer, or wants something that a person must allow.
    def go_on(self, id, messages):
        while True:
            reply = self.model(messages)
            if "say" in reply:
                self.save(id, messages, "done", reply["say"])
                return self.task(id)
            tool, args = reply["call"]["tool"], reply["call"]["args"]
            messages.append({"role": "model", "call": reply["call"]})
            # The tool says whether it is dangerous. What the model says about it does not count.
            if self.tools[tool]["danger"] and not self.db.all("SELECT id FROM approvals WHERE task = ? AND state = 'yes'", id):
                self.save(id, messages, "waiting")
                self.db.run("INSERT INTO approvals (task, tool, args, until) VALUES (?, ?, ?, ?)", id, tool, json.dumps(args), self.now() + OPEN_FOR)
                return self.task(id)
            messages.append({"role": "tool", "result": self.run(tool, args)})

    # Once and never again: after an error nobody knows whether it was done.
    def run(self, tool, args):
        try:
            return self.tools[tool]["run"](args)
        except Exception as error:
            print(f"{tool}: {error}", file=sys.stderr)
            return {"error": "tool_failed"}

    # GET /tasks/:id
    def task(self, id):
        rows = self.db.all("SELECT * FROM tasks WHERE id = ?", id)
        if not rows:
            return {"error": "no_such_task"}
        approvals = self.db.all("SELECT id, tool, args, until, state, by FROM approvals WHERE task = ? ORDER BY id", id)
        for approval in approvals:
            approval["args"] = json.loads(approval["args"])
            if approval["state"] == "open" and approval["until"] <= self.now():
                approval["state"] = "ended"
        ended = approvals and approvals[-1]["state"] == "ended"
        return {"task": id, "state": "ended" if ended else rows[0]["state"], "answer": rows[0]["answer"], "approvals": approvals}

    # POST /approvals/:id
    def press(self, id, answer, by):
        if answer not in ("yes", "no"):
            return {"error": "yes_or_no"}
        rows = self.db.all("SELECT * FROM approvals WHERE id = ?", id)
        if not rows:
            return {"error": "no_such_approval"}
        approval = rows[0]
        # The write is the question: of two who press together, one changes the row.
        mine = self.db.run("UPDATE approvals SET state = ?, by = ? WHERE id = ? AND state = 'open' AND until > ?", answer, by, id, self.now())
        if mine == 0:
            [now] = self.db.all("SELECT state FROM approvals WHERE id = ?", id)
            return {"error": "too_late" if now["state"] == "open" else "already_answered"}
        self.db.run("UPDATE tasks SET state = 'working' WHERE id = ?", approval["task"])
        # The arguments the person saw. Asked again, the model might want something else.
        result = self.run(approval["tool"], json.loads(approval["args"])) if answer == "yes" else {"error": "refused"}
        [task] = self.db.all("SELECT messages FROM tasks WHERE id = ?", approval["task"])
        return self.go_on(approval["task"], json.loads(task["messages"]) + [{"role": "tool", "result": result}])
