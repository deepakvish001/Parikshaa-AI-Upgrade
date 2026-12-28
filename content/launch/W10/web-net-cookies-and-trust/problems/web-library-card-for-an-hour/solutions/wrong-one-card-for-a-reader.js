class CardDesk {
  constructor(idle, total) {
    this.idle = idle;
    this.total = total;
    this.sessions = new Map();
  }

  login(time, user, id, oldId) {
    if (oldId !== null) this.sessions.delete(oldId);
    for (const [key, one] of this.sessions) if (one.user === user) this.sessions.delete(key);
    this.sessions.set(id, { user, start: time, lastUse: time });
  }

  visit(time, id) {
    const session = this.sessions.get(id);
    if (session === undefined) return "login again";
    if (time - session.lastUse >= this.idle || time - session.start >= this.total) {
      this.sessions.delete(id);
      return "login again";
    }
    session.lastUse = time;
    return session.user;
  }

  logout(time, id) {
    this.sessions.delete(id);
  }
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").split("\n");
  const [n, idle, total] = lines[0].split(" ").map(Number);
  const desk = new CardDesk(idle, total);
  const out = [];
  for (let i = 1; i <= n; i++) {
    const [kind, time, a, b, c] = lines[i].split(" ");
    if (kind === "login") desk.login(Number(time), a, b, c === "-" ? null : c);
    else if (kind === "visit") out.push(desk.visit(Number(time), a));
    else desk.logout(Number(time), a);
  }
  console.log(out.join("\n"));
}

main();
