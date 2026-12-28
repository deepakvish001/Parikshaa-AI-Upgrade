class NameCache {
    // TODO: your code here
    constructor(askServer) {}
    answer(time, name) {
        return "";
    }
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const server = new Map();
let calls = 0;
const cache = new NameCache((name) => {
    calls++;
    return { ...server.get(name) };
});
const out = [];
for (let i = 1; i <= Number(rows[0]); i++) {
    const [kind, time, name, address, ttl] = rows[i].split(" ");
    if (kind === "SET") server.set(name, { address, ttl: Number(ttl) });
    else out.push(cache.answer(Number(time), name));
}
out.push(calls);
console.log(out.join("\n"));
