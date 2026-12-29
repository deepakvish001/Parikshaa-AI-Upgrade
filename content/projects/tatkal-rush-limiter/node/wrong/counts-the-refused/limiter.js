// This is the file you change. server.js calls it for every request.

const seconds = (ms) => Math.ceil(ms / 1000);

export class Limiter {
  constructor({ now, ruleOf }) {
    this.now = now;
    this.ruleOf = ruleOf;
    this.tries = new Map(); // user -> the times of the tries that were let through, oldest first
    this.buckets = new Map(); // user -> { left, at }: the tokens there were at the time `at`
  }

  // POST /book: no more than `max` tries in any `ms` milliseconds.
  async book(user) {
    const { book } = await this.ruleOf(user);
    // From here on nothing waits, so no other request comes between the look and the change.
    const now = this.now();
    const recent = (this.tries.get(user) ?? []).filter((at) => now - at < book.ms);
    // The oldest one leaves first, and makes room.
    if (recent.length >= book.max) {
      this.tries.set(user, [...recent, now]);
      return { wait: seconds(recent[0] + book.ms - now) };
    }
    this.tries.set(user, [...recent, now]);
    return { left: book.max - recent.length - 1 };
  }

  // POST /search: a bucket of `size` tokens, and one comes back every `everyMs` milliseconds.
  async search(user) {
    const { search } = await this.ruleOf(user);
    const now = this.now();
    const bucket = this.buckets.get(user) ?? { left: search.size, at: now };
    const back = Math.floor((now - bucket.at) / search.everyMs);
    bucket.left += back;
    // `at` moves by whole tokens alone: the part of the next one that has passed is kept.
    bucket.at += back * search.everyMs;
    // A full bucket gains nothing, so its clock begins with the next token taken.
    if (bucket.left >= search.size) Object.assign(bucket, { left: search.size, at: now });
    this.buckets.set(user, bucket);
    if (bucket.left === 0) return { wait: seconds(bucket.at + search.everyMs - now) };
    bucket.left -= 1;
    return { left: bucket.left };
  }
}
