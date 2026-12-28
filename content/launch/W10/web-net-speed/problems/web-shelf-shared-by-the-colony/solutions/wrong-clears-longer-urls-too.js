class Shelf {
    constructor(askOrigin) {
        this.askOrigin = askOrigin;
        this.places = new Map();
    }

    get(time, url, headers) {
        const place = this.places.get(url);
        const old = place && place.answers.get(this.key(place.vary, headers));
        if (old === undefined) {
            const reply = this.askOrigin(url, headers, null);
            this.store(time, url, headers, reply);
            return `miss ${reply.tag}`;
        }
        const age = time - old.since;
        if (age < old.life) return `hit ${old.tag}`;
        const given = old.tag;
        const waits = age >= old.life + old.swr;
        const reply = this.askOrigin(url, headers, old.tag);
        if (reply.status === 304) {
            old.since = time;
            old.life = reply.life;
            old.swr = reply.swr;
        } else {
            this.store(time, url, headers, reply);
        }
        if (!waits) return `stale ${given}`;
        return reply.status === 304 ? `304 ${given}` : `miss ${reply.tag}`;
    }

    sent(url, status) {
        if (status >= 400) return;
        for (const other of [...this.places.keys()]) if (other.startsWith(url)) this.places.delete(other);
    }

    key(vary, headers) {
        return JSON.stringify(vary.map((name) => headers[name] ?? null));
    }

    store(time, url, headers, { tag, life, swr, vary }) {
        if (vary.includes("*")) return;
        if (!this.places.has(url)) this.places.set(url, { vary, answers: new Map() });
        this.places.get(url).answers.set(this.key(vary, headers), { tag, life, swr, since: time });
    }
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
