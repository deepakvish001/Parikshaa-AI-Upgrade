// This is the file you change. server.js calls it for every question.

const MOST_TURNS = 6;
const MOST_TRIES = 3;

export class Agent {
  constructor({ model, tools }) {
    this.model = model;
    this.tools = tools;
  }

  // POST /ask
  async ask(question) {
    // Of this question alone: another one may be on its way at the same time.
    const messages = [{ role: "user", text: question }];
    for (let turns = 1; ; turns++) {
      const reply = await this.model(messages);
      if (reply.calls === undefined) return { answer: reply.say, turns };
      if (turns === MOST_TURNS) return { answer: null, stopped: "too_many_turns", turns };
      reply.calls = reply.calls.slice(0, 1);
      messages.push({ role: "model", calls: reply.calls });
      const results = await Promise.all(reply.calls.map((call) => this.run(call)));
      messages.push(...reply.calls.map(({ id }, i) => ({ role: "tool", id, result: results[i] })));
    }
  }

  // What the model is told about one call. It never throws: a mistake is a result too, and the model can mend it.
  async run({ tool: name, args }) {
    // Object.hasOwn, so that a tool called "toString" is not found either.
    if (!Object.hasOwn(this.tools, name)) return { error: "no_such_tool" };
    const tool = this.tools[name];
    const bad = Object.entries(tool.args).find(([arg, type]) => typeof args[arg] !== type);
    if (bad !== undefined) return { error: "bad_args", arg: bad[0] };
    for (let tries = tool.safe ? MOST_TRIES : 1; tries > 0; tries--) {
      try {
        return await tool.run(args);
      } catch (error) {
        console.error(`${name}: ${error.message}`);
      }
    }
    return { error: "tool_failed" };
  }
}
