# This is the file you change. server.py calls it for every request.


class Agent:
    def __init__(self, model, tools, db, now):
        self.model = model  # model(messages) is {"say"} or {"call": {"tool", "args"}}
        self.tools = tools  # tools["send_money"] is {"danger", "run"}; run(args) gives its result
        self.db = db  # db.run(sql, *values) and db.all(sql, *values)
        self.now = now  # now() is the time in milliseconds; the checks move it

    # Called once, when the server starts.
    def open(self):
        self.db.run("CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, answer TEXT)")

    # POST /tasks
    def start(self, text):
        messages = [{"role": "user", "text": text}]
        while True:
            reply = self.model(messages)
            if "say" in reply:
                [task] = self.db.all("INSERT INTO tasks (answer) VALUES (?) RETURNING id", reply["say"])
                return self.task(task["id"])
            # Nobody is asked. Whatever the model wants is done.
            call = reply["call"]
            messages += [{"role": "model", "call": call}, {"role": "tool", "result": self.tools[call["tool"]]["run"](call["args"])}]

    # GET /tasks/:id
    def task(self, id):
        rows = self.db.all("SELECT * FROM tasks WHERE id = ?", id)
        if not rows:
            return {"error": "no_such_task"}
        return {"task": id, "state": "done", "answer": rows[0]["answer"], "approvals": []}

    # POST /approvals/:id
    def press(self, id, answer, by):
        return {"error": "no_such_approval"}
