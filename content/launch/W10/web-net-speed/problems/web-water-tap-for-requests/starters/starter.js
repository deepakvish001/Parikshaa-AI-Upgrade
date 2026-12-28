class TapLimiter {
    // TODO: your code here
    constructor(b, r, s) {}
    ask(time, client, cost) {
        return "";
    }
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const out = [];
let at = 1;
for (let i = 0; i < Number(rows[0]); i++) {
    const [b, r, s, q] = rows[at++].split(" ").map(Number);
    const tap = new TapLimiter(b, r, s);
    for (let j = 0; j < q; j++) {
        const [time, client, cost] = rows[at++].split(" ");
        out.push(tap.ask(Number(time), client, Number(cost)));
    }
}
console.log(out.join("\n"));
