class Breaker {
  //> constructor(limit, rest, probes) { ~   // TODO: the settings, and the state it starts in ~ } ~ allow(now) { ~   return true; ~ } ~ done(now, ok, token) { ~ }
  constructor(limit, rest, probes) {
    Object.assign(this, { limit, rest, probes, round: 0 });
    this.enter("closed", 0);
  }

  /** Every change of state goes through here, so no count of the old state is left over. */
  enter(state, now) {
    this.state = state;
    this.since = now;
    this.round += 1;
    this.bad = this.good = this.given = 0;
  }

  allow(now) {
    if (this.state === "open" && now - this.since >= this.rest) this.enter("half", now);
    if (this.state === "open" || (this.state === "half" && this.given === this.probes)) return false;
    this.given += 1;
    return this.round;
  }

  done(now, ok, token) {
    if (token !== this.round) return;
    if (!ok) {
      this.bad += 1;
      if (this.state === "half" || this.bad === this.limit) this.enter("open", now);
      return;
    }
    this.bad = 0;
    this.good += 1;
    if (this.state === "half" && this.good === this.probes) this.enter("closed", now);
  }
  //<
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const breaker = new Breaker(...lines[1].split(" ").map(Number));
  const tokens = new Map();
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, name] = line.split(" ");
    if (kind === "ask") {
      const token = breaker.allow(Number(now));
      if (token) tokens.set(name, token);
      out.push(`${name} ${token ? "sent" : "refused"}`);
    } else if (tokens.has(name)) {
      const token = tokens.get(name);
      tokens.delete(name);
      breaker.done(Number(now), kind === "ok", token);
    }
  }
  console.log(out.join("\n"));
}

main();
