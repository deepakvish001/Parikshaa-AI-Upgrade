// This is the file you change. server.js calls it for every request.

export class Cache {
  constructor({ size, ms, now, catalogue }) {
    this.size = size; // how many books it may keep
    this.ms = ms; // how long it may keep one
    this.now = now; // now() is the time in milliseconds; the checks move it
    this.catalogue = catalogue; // await catalogue.read(id) and await catalogue.write(id, { title, shelf })
  }

  // GET /books/:id. Gives the book, or null when there is none.
  async get(id) {
    return this.catalogue.read(id);
  }

  // PUT /books/:id. Gives the book as it is now.
  async change(id, { title, shelf }) {
    return this.catalogue.write(id, { title, shelf });
  }
}
