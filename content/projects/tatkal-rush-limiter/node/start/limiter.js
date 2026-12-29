// This is the file you change. server.js calls it for every request.

export class Limiter {
  constructor({ now, ruleOf }) {
    this.now = now; // now() is the time in milliseconds; the checks move it
    this.ruleOf = ruleOf; // await ruleOf(user) is { book: { max, ms }, search: { size, everyMs } }
  }

  // POST /book: no more than `max` tries in any `ms` milliseconds.
  async book(user) {
    const { book } = await this.ruleOf(user);
    return { left: book.max };
  }

  // POST /search: a bucket of `size` tokens, and one comes back every `everyMs` milliseconds.
  async search(user) {
    const { search } = await this.ruleOf(user);
    return { left: search.size };
  }
}
