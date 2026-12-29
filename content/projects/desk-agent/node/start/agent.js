// This is the file you change. server.js calls it for every question.

export class Agent {
  constructor({ model, tools }) {
    this.model = model; // await model(messages) is { say } or { calls: [{ id, tool, args }, ...] }
    this.tools = tools; // tools.fee_due is { args: { roll: "number" }, safe, run }; await run(args) gives its result
  }

  // POST /ask
  async ask(question) {
    const messages = [{ role: "user", text: question }];
    const reply = await this.model(messages);
    // It may want a tool first. Then there is nothing to say yet.
    return { answer: reply.say ?? "Let me look that up.", turns: 1 };
  }
}
