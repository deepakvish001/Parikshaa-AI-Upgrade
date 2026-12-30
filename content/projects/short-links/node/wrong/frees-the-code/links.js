// This is the file you change. server.js calls it for every request.

const DAY = 24 * 60 * 60 * 1000;
const CODE = /^[a-z0-9-]{3,20}$/;

const shown = ({ code, url, ends }) => ({ code, url, ends });

export class Links {
  constructor({ now, codes }) {
    this.now = now;
    this.codes = codes;
    // An ended link stays here: its code is on old posters, so nobody else may get it.
    this.links = new Map(); // code -> { code, url, owner, visits, ends }
  }

  live(link) {
    return this.now() < link.ends;
  }

  // POST /links. `code` is undefined when the person leaves the choice to us.
  async make({ owner, url, days, code }) {
    if (code !== undefined && !CODE.test(code)) return { error: "bad_code" };
    for (;;) {
      const wanted = code ?? (await this.codes.draw());
      // From here on nothing waits, so no other request comes between the looks and the change.
      const same = [...this.links.values()].find((l) => l.owner === owner && l.url === url && this.live(l));
      if (same !== undefined) return { made: false, link: shown(same) };
      const there = this.links.get(wanted);
      if (there === undefined || !this.live(there)) {
        const link = { code: wanted, url, owner, visits: 0, ends: this.now() + days * DAY };
        this.links.set(wanted, link);
        return { made: true, link: shown(link) };
      }
      // The box can draw again. A person must choose again.
      if (code !== undefined) return { error: "code_taken" };
    }
  }

  // GET /go/:code
  open(code) {
    const link = this.links.get(code);
    if (link === undefined) return { error: "no_such_link" };
    if (!this.live(link)) return { error: "link_ended" };
    link.visits += 1;
    return { to: link.url };
  }

  // GET /links/:code
  about(code) {
    const link = this.links.get(code);
    if (link === undefined) return { error: "no_such_link" };
    return { ...link, live: this.live(link) };
  }
}
