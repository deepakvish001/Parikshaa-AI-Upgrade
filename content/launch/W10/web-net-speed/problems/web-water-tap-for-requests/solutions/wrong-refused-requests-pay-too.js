class TapLimiter {
    constructor(b, r, s) {
        this.b = b;
        this.r = r;
        this.s = s;
        this.buckets = new Map();
    }

    ask(time, client, cost) {
        const full = this.b * this.s;
        let bucket = this.buckets.get(client);
        if (bucket === undefined) {
            bucket = { parts: full, seen: time };
            this.buckets.set(client, bucket);
        }
        bucket.parts = Math.min(full, bucket.parts + (time - bucket.seen) * this.r);
        bucket.seen = time;
        if (cost > this.b) return "never";
        const missing = cost * this.s - bucket.parts;
        if (missing > 0) {
            bucket.parts = 0;
            return `429 ${Math.ceil(missing / this.r)}`;
        }
        bucket.parts -= cost * this.s;
        return "ok";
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
