// This is the file you change. server.js calls it for every request.

const DAY = 24 * 60 * 60 * 1000;

export class Links {
  constructor({ now, codes }) {
    this.now = now; // now() is the time in milliseconds; the checks move it
    this.codes = codes; // await codes.draw() is a short code, perhaps one that is taken
    this.links = new Map(); // code -> { code, url, owner, visits, ends }
  }

  // POST /links. `code` is undefined when the person leaves the choice to us.
  // Gives { made: true, link: { code, url, ends } }, made: false for a link that was there, or { error }.
  async make({ owner, url, days, code }) {
    const drawn = await this.codes.draw();
    const link = { code: drawn, url, owner, visits: 0, ends: this.now() + days * DAY };
    this.links.set(drawn, link);
    return { made: true, link: { code: drawn, url, ends: link.ends } };
  }

  // GET /go/:code. Gives { to: the long address } or { error }.
  open(code) {
    return { error: "no_such_link" };
  }

  // GET /links/:code. Gives { code, url, owner, visits, ends, live } or { error }.
  about(code) {
    return { error: "no_such_link" };
  }
}
