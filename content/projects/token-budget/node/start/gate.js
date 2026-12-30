// This is the file you change. server.js calls it for every request.

export class Gate {
  constructor({ models, tokensOf, budgets, now }) {
    this.models = models; // models.large and models.small, each { price, most, ask }
    this.tokensOf = tokensOf; // tokensOf(question) is a number
    this.budgets = budgets; // budgets.fest is 500: paise for one day
    this.now = now; // now() is the time in milliseconds; the checks move it
  }

  // POST /ask
  async ask(team, question) {
    const { text } = await this.models.large.ask(question);
    return { answer: text, from: "large", cost: 0, left: this.budgets[team] };
  }

  // GET /report
  report() {
    return { day: "", teams: [] };
  }
}
