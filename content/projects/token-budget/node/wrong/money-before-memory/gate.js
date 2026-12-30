// This is the file you change. server.js calls it for every request.

const INDIA = 5.5 * 60 * 60 * 1000;

const same = (question) => question.trim().toLowerCase().replace(/\s+/g, " ");

export class Gate {
  constructor({ models, tokensOf, budgets, now }) {
    this.models = models;
    this.tokensOf = tokensOf;
    this.budgets = budgets;
    this.now = now;
    this.day = undefined;
    this.pages = new Map(); // team -> its page of today
  }

  today() {
    return new Date(this.now() + INDIA).toISOString().slice(0, 10);
  }

  // What a team did today. Yesterday's pages are dropped, but a call that is still running keeps the page it began on.
  page(team) {
    const day = this.today();
    if (day !== this.day) {
      this.day = day;
      this.pages.clear();
    }
    if (!this.pages.has(team)) {
      this.pages.set(team, { budget: this.budgets[team], spent: 0, held: 0, known: new Map(), large: 0, small: 0, cache: 0, failed: 0, refused: 0 });
    }
    return this.pages.get(team);
  }

  // POST /ask
  async ask(team, question) {
    if (!Object.hasOwn(this.budgets, team)) return { error: "no_such_team" };
    const page = this.page(team);
    const left = () => page.budget - page.spent - page.held;

    // An answer we have costs nothing, so it does not matter how much is left.
    const known = page.known.get(same(question));
    if (known !== undefined && (this.tokensOf(question) + this.models.small.most) * this.models.small.price <= left()) {
      page.cache += 1;
      return { answer: known, from: "cache", cost: 0, left: left() };
    }

    const worst = (name) => (this.tokensOf(question) + this.models[name].most) * this.models[name].price;
    const name = ["large", "small"].find((one) => worst(one) <= left());
    if (name === undefined) {
      page.refused += 1;
      return { error: "over_budget", left: left() };
    }

    // Held before the call, so that whoever asks while it runs sees less money.
    const hold = worst(name);
    page.held += hold;
    try {
      const { text, tokens } = await this.models[name].ask(question);
      page.held -= hold;
      const cost = tokens * this.models[name].price;
      page.spent += cost;
      page[name] += 1;
      page.known.set(same(question), text);
      return { answer: text, from: name, cost, left: left() };
    } catch (error) {
      console.error(`${name}: ${error.message}`);
      page.held -= hold;
      page.failed += 1;
      return { error: "model_failed", left: left() };
    }
  }

  // GET /report
  report() {
    const teams = Object.keys(this.budgets).sort().map((team) => {
      const { budget, spent, held, large, small, cache, failed, refused } = this.page(team);
      return { team, spent, left: budget - spent - held, large, small, cache, failed, refused };
    });
    return { day: this.today(), teams };
  }
}
