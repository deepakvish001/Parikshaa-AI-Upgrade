// This is the file you change. server.js calls it for every request.

export class Agent {
  constructor({ model, tools, db, now }) {
    this.model = model; // await model(messages) is { say } or { call: { tool, args } }
    this.tools = tools; // tools.send_money is { danger, run }; await run(args) gives its result
    this.db = db; // db.run(sql, ...values) and db.all(sql, ...values)
    this.now = now; // now() is the time in milliseconds; the checks move it
  }

  // Called once, when the server starts.
  open() {
    this.db.run("CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, answer TEXT)");
  }

  // POST /tasks
  async start(text) {
    const messages = [{ role: "user", text }];
    for (;;) {
      const { say, call } = await this.model(messages);
      if (say !== undefined) {
        const [{ id }] = this.db.all("INSERT INTO tasks (answer) VALUES (?) RETURNING id", say);
        return this.task(id);
      }
      // Nobody is asked. Whatever the model wants is done.
      messages.push({ role: "model", call }, { role: "tool", result: await this.tools[call.tool].run(call.args) });
    }
  }

  // GET /tasks/:id
  task(id) {
    const [task] = this.db.all("SELECT * FROM tasks WHERE id = ?", id);
    if (task === undefined) return { error: "no_such_task" };
    return { task: id, state: "done", answer: task.answer, approvals: [] };
  }

  // POST /approvals/:id
  async press(id, answer, by) {
    return { error: "no_such_approval" };
  }
}
