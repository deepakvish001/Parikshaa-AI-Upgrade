// This is the file you change. server.js calls it for every request.

export class Cache {
  constructor({ size, ms, now, catalogue }) {
    this.size = size;
    this.ms = ms;
    this.now = now;
    this.catalogue = catalogue;
    // A Map keeps the order in which things were put in: the least recently used book stands first.
    this.kept = new Map(); // id -> { book, until }
    this.last = undefined;
    this.asking = new Map(); // id -> the reading that is under way, a promise
  }

  // GET /books/:id. Gives the book, or null when there is none.
  async get(id) {
    const entry = this.kept.get(id);
    if (entry !== undefined && this.now() < entry.until) {
      // Out and in again: now it stands last.
      this.kept.delete(id);
      this.kept.set(id, entry);
      return entry.book;
    }
    return this.asking.get(id) ?? this.ask(id);
  }

  // One reading for everybody who asks while it is under way.
  ask(id) {
    const before = this.last ?? Promise.resolve();
    this.last = before.catch(() => {}).then(() => this.catalogue.read(id));
    this.last.catch(() => {});
    const reading = this.last
      .then((book) => {
        // A change has taken this reading off the list: what it brings is old.
        if (book !== null && this.asking.get(id) === reading) this.keep(id, book);
        return book;
      })
      .finally(() => {
        if (this.asking.get(id) === reading) this.asking.delete(id);
      });
    this.asking.set(id, reading);
    return reading;
  }

  keep(id, book) {
    const now = this.now();
    for (const [old, { until }] of this.kept) if (now >= until) this.kept.delete(old);
    if (this.kept.size >= this.size) this.kept.delete(this.kept.keys().next().value);
    this.kept.set(id, { book, until: now + this.ms });
  }

  // PUT /books/:id. Gives the book as it is now.
  async change(id, { title, shelf }) {
    const book = await this.catalogue.write(id, { title, shelf });
    // Only after the writing: cleared before it, the old book could come back in the meantime.
    this.kept.delete(id);
    this.asking.delete(id);
    return book;
  }
}
