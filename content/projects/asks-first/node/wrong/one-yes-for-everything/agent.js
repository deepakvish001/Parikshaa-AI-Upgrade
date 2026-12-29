// This is the file you change. server.js calls it for every request.

const OPEN_FOR = 30 * 60 * 1000;

export class Agent {
  constructor({ model, tools, db, now }) {
    this.model = model;
    this.tools = tools;
    this.db = db;
    this.now = now;
  }

  // Called once, when the server starts.
  open() {
    // The whole conversation is in the file: a person may answer long after this program was started again.
    this.db.run("CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY, messages TEXT NOT NULL, state TEXT NOT NULL, answer TEXT)");
    this.db.run("CREATE TABLE IF NOT EXISTS approvals (id INTEGER PRIMARY KEY, task INTEGER NOT NULL, tool TEXT NOT NULL, args TEXT NOT NULL, until INTEGER NOT NULL, state TEXT NOT NULL DEFAULT 'open', by TEXT)");
  }

  // POST /tasks
  async start(text) {
    const messages = [{ role: "user", text }];
    const [{ id }] = this.db.all("INSERT INTO tasks (messages, state) VALUES (?, 'working') RETURNING id", JSON.stringify(messages));
    return this.goOn(id, messages);
  }

  // Until the model has said its answer, or wants something that a person must allow.
  async goOn(id, messages) {
    const save = (state, answer = null) => this.db.run("UPDATE tasks SET messages = ?, state = ?, answer = ? WHERE id = ?", JSON.stringify(messages), state, answer, id);
    for (;;) {
      const { say, call } = await this.model(messages);
      if (say !== undefined) {
        save("done", say);
        return this.task(id);
      }
      messages.push({ role: "model", call });
      // The tool says whether it is dangerous. What the model says about it does not count.
      if (this.tools[call.tool].danger && this.db.all("SELECT id FROM approvals WHERE task = ? AND state = 'yes'", id).length === 0) {
        save("waiting");
        this.db.run("INSERT INTO approvals (task, tool, args, until) VALUES (?, ?, ?, ?)", id, call.tool, JSON.stringify(call.args), this.now() + OPEN_FOR);
        return this.task(id);
      }
      messages.push({ role: "tool", result: await this.run(call.tool, call.args) });
    }
  }

  // Once and never again: after an error nobody knows whether it was done.
  async run(tool, args) {
    try {
      return await this.tools[tool].run(args);
    } catch (error) {
      console.error(`${tool}: ${error.message}`);
      return { error: "tool_failed" };
    }
  }

  // GET /tasks/:id
  task(id) {
    const [task] = this.db.all("SELECT * FROM tasks WHERE id = ?", id);
    if (task === undefined) return { error: "no_such_task" };
    const approvals = this.db.all("SELECT * FROM approvals WHERE task = ? ORDER BY id", id).map(({ id, tool, args, until, state, by }) => (
      { id, tool, args: JSON.parse(args), until, state: state === "open" && until <= this.now() ? "ended" : state, by }));
    const state = approvals.at(-1)?.state === "ended" ? "ended" : task.state;
    return { task: id, state, answer: task.answer, approvals };
  }

  // POST /approvals/:id
  async press(id, answer, by) {
    if (answer !== "yes" && answer !== "no") return { error: "yes_or_no" };
    const [approval] = this.db.all("SELECT * FROM approvals WHERE id = ?", id);
    if (approval === undefined) return { error: "no_such_approval" };
    // The write is the question: of two who press together, one changes the row.
    const mine = this.db.run("UPDATE approvals SET state = ?, by = ? WHERE id = ? AND state = 'open' AND until > ?", answer, by, id, this.now());
    if (mine === 0) {
      const [{ state }] = this.db.all("SELECT state FROM approvals WHERE id = ?", id);
      return { error: state === "open" ? "too_late" : "already_answered" };
    }
    this.db.run("UPDATE tasks SET state = 'working' WHERE id = ?", approval.task);
    // The arguments the person saw. Asked again, the model might want something else.
    const result = answer === "yes" ? await this.run(approval.tool, JSON.parse(approval.args)) : { error: "refused" };
    const [{ messages }] = this.db.all("SELECT messages FROM tasks WHERE id = ?", approval.task);
    return this.goOn(approval.task, [...JSON.parse(messages), { role: "tool", result }]);
  }
}
