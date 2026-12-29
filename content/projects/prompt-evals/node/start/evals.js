// This is the file you change. server.js calls it for every request.

export class Evals {
  constructor({ model, atOnce }) {
    this.model = model; // await model(prompt, input) is a text
    this.atOnce = atOnce; // how many calls the model takes at one time
    this.runs = new Map(); // id -> what POST /runs answered
  }

  // POST /runs
  async run(prompt, cases) {
    const results = [];
    for (const { id, input, check } of cases) {
      const answer = await this.model(prompt, input);
      results.push({ id, result: answer === check.want ? "pass" : "fail", answer });
    }
    const out = { run: `r${this.runs.size + 1}`, passed: 0, failed: 0, errors: 0, results };
    this.runs.set(out.run, out);
    return out;
  }

  // GET /runs/:id
  get(id) {
    return this.runs.get(id) ?? { error: "no_such_run" };
  }

  // GET /compare?before=r1&after=r2
  compare(before, after) {
    return { better: [], worse: [], same: [], only_before: [], only_after: [] };
  }
}
