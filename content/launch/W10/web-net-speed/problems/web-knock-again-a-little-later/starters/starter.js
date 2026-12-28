function knockAgain(method, plan, send) {
    // TODO: your code here
    return "final";
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const out = [];
for (let i = 0; i < Number(rows[0]); i++) {
    const [method, base, cap, tries, last] = rows[3 * i + 1].split(" ");
    const percent = rows[3 * i + 2].split(" ").map(Number);
    const answers = rows[3 * i + 3].split(" ");
    const times = [];
    const send = (time) => {
        const [status, after] = (answers[times.length] ?? "200").split(":");
        times.push(time);
        return { status: Number(status), after: after === undefined ? null : Number(after) };
    };
    const plan = { base: Number(base), cap: Number(cap), tries: Number(tries), last: Number(last), percent };
    out.push([knockAgain(method, plan, send), ...times].join(" "));
}
console.log(out.join("\n"));
