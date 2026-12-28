class CardDesk {
  constructor(idle, total) {
    // TODO: your code here
  }

  login(time, user, id, oldId) {
    // TODO: your code here
  }

  visit(time, id) {
    // TODO: your code here
    return "login again";
  }

  logout(time, id) {
    // TODO: your code here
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
