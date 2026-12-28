class Shelf {
    // TODO: your code here
    constructor(askOrigin) {}
    get(time, url, headers) {
        return "";
    }
    sent(url, status) {}
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const press = new Map();
let calls = 0;
let bytes = 0;
const shelf = new Shelf((url, headers, tag) => {
    calls++;
    const page = press.get(url);
    const vary = page.vary === "-" ? [] : page.vary.split(",");
    const parts = page.vary === "*" ? [] : vary.map((name) => headers[name] ?? "none");
    const now = [page.version, ...parts].join(".");
    const same = tag === now;
    if (!same) bytes += page.size;
    return { status: same ? 304 : 200, tag: now, life: page.life, swr: page.swr, vary };
});
const out = [];
for (let i = 1; i <= Number(rows[0]); i++) {
    const [kind, time, url, ...rest] = rows[i].split(" ");
    if (kind === "SET") {
        const [version, size, life, swr, vary] = rest;
        press.set(url, { version, size: Number(size), life: Number(life), swr: Number(swr), vary });
    } else if (kind === "SEND") {
        shelf.sent(url, Number(rest[1]));
    } else {
        bytes = 0;
        const headers = Object.create(null);
        for (const pair of rest) headers[pair.split("=")[0]] = pair.split("=")[1];
        out.push(`${shelf.get(Number(time), url, headers)} ${bytes}`);
    }
}
out.push(calls);
console.log(out.join("\n"));
