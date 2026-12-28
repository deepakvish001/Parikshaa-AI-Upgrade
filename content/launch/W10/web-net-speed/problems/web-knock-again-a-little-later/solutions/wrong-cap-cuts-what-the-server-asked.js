function knockAgain(method, plan, send) {
    const safeTwice = ["GET", "HEAD", "OPTIONS", "PUT", "DELETE"].includes(method);
    let time = 0;
    let full = plan.base;
    for (let k = 1; ; k++) {
        const { status, after } = send(time);
        const asked = status === 429 || status === 503;
        const lost = status === 502 || status === 504 || status === 0;
        if (!asked && !(lost && safeTwice)) return "final";
        if (k === plan.tries) return "tries";
        let wait = Math.floor((full * plan.percent[k - 1]) / 100);
        if (after !== null) wait = Math.max(wait, Math.min(plan.cap, after * 1000));
        if (time + wait > plan.last) return "late";
        time += wait;
        full = Math.min(plan.cap, full * 2);
    }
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
