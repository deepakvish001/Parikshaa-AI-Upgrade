// This is the file you change. server.js calls it for every request.

const MOST_TRIES = 3;

// The last number of a text, "42,500" too. A sentence often counts other things first.
function lastNumber(text) {
  const last = text.match(/-?\d[\d,]*(?:\.\d+)?/g)?.at(-1);
  return last === undefined ? NaN : Number(last.replaceAll(",", ""));
}

function objectOf(text) {
  try {
    const got = JSON.parse(text);
    return typeof got === "object" && !Array.isArray(got) ? got : null;
  } catch {
    return null;
  }
}

// Each says whether an answer is right. What the model wrote may be anything, and none of them may throw for it.
const JUDGES = new Map([
  ["exact", (answer, { want }) => answer.trim() === want],
  ["contains", (answer, { want }) => want.every((part) => answer.toLowerCase().includes(part.toLowerCase()))],
  ["number", (answer, { want, within }) => Math.abs(lastNumber(answer) - want) <= within],
  ["json", (answer, { want }) => {
    const got = objectOf(answer);
    return got !== null && Object.entries(want).every(([field, value]) => Object.hasOwn(got, field) && got[field] === value);
  }],
]);

// Lets so many in at one time. Whoever leaves hands the place to the next.
class Places {
  constructor(free) {
    this.free = free;
    this.waiting = [];
  }

  async within(work) {
    if (this.free > 0) this.free -= 1;
    else await new Promise((enter) => this.waiting.push(enter));
    try {
      return await work();
    } finally {
      const next = this.waiting.shift();
      if (next === undefined) this.free += 1;
      else next();
    }
  }
}

export class Evals {
  constructor({ model, atOnce }) {
    this.model = model;
    this.places = new Places(atOnce); // of the server, not of a run: the model does not care who calls
    this.runs = new Map(); // id -> what POST /runs answered
    this.made = 0;
  }

  async ask(prompt, input) {
    for (let tries = MOST_TRIES; tries > 0; tries--) {
      try {
        return await this.model(prompt, input);
      } catch (error) {
        console.error(`${input}: ${error.message}`);
      }
    }
  }

  async judge(prompt, { id, input, check }) {
    const right = JUDGES.get(check?.kind);
    if (right === undefined || check.want === undefined) return { id, result: "error", why: "bad_check" };
    const answer = await this.places.within(() => this.ask(prompt, input));
    if (answer === undefined) return { id, result: "error", why: "model_failed" };
    return { id, result: right(answer, check) ? "pass" : "fail", answer };
  }

  // POST /runs
  async run(prompt, cases) {
    const results = await Promise.all(cases.map((one) => this.judge(prompt, one)));
    const times = (result) => results.filter((one) => one.result === result).length;
    const out = { run: `r${++this.made}`, passed: times("pass"), failed: times("fail"), errors: times("error"), results };
    this.runs.set(out.run, out);
    return out;
  }

  // GET /runs/:id
  get(id) {
    return this.runs.get(id) ?? { error: "no_such_run" };
  }

  // GET /compare?before=r1&after=r2
  compare(before, after) {
    if (!this.runs.has(before) || !this.runs.has(after)) return { error: "no_such_run" };
    // By the id of a case: the list may have grown or changed its order between the two runs.
    const passes = (run) => new Map(this.runs.get(run).results.map(({ id, result }) => [id, result === "pass"]));
    const [old, fresh] = [passes(before), passes(after)];
    const out = { better: [], worse: [], same: [], only_before: [...old.keys()].filter((id) => !fresh.has(id)), only_after: [] };
    for (const [id, good] of fresh) {
      const was = this.runs.get(before).results[this.runs.get(after).results.findIndex((one) => one.id === id)];
      const kind = was === undefined ? "only_after" : (was.result === "pass") === good ? "same" : good ? "better" : "worse";
      out[kind].push(id);
    }
    return out;
  }
}
