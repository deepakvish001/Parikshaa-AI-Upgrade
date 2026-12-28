function push(heap, item, before) {
    let i = heap.length;
    heap.push(item);
    while (i > 0) {
        const up = (i - 1) >> 1;
        if (!before(item, heap[up])) break;
        heap[i] = heap[up];
        i = up;
    }
    heap[i] = item;
}

function pop(heap, before) {
    const top = heap[0];
    const item = heap.pop();
    if (heap.length === 0) return top;
    let i = 0;
    while (true) {
        let kid = 2 * i + 1;
        if (kid >= heap.length) break;
        if (kid + 1 < heap.length && before(heap[kid + 1], heap[kid])) kid++;
        if (!before(heap[kid], item)) break;
        heap[i] = heap[kid];
        i = kid;
    }
    heap[i] = item;
    return top;
}

function loadPage(setup, files) {
    const LIMIT = 6;
    const hosts = new Map();
    const waitsFor = files.map(() => []);
    const left = files.map((f) => f.needs.length);
    const spans = files.map(() => [0, 0]);
    const sooner = (a, b) => spans[a][1] < spans[b][1];
    const first = (a, b) => files[a].priority - files[b].priority < 0 || (files[a].priority === files[b].priority && a < b);
    const running = [];
    let opened = 0;
    let found = [];
    files.forEach((f, i) => {
        if (!hosts.has(f.host)) hosts.set(f.host, { waiting: [], idle: 0, open: 0 });
        for (const need of f.needs) waitsFor[need - 1].push(i);
        if (left[i] === 0) found.push(i);
    });
    let now = 0;
    while (true) {
        const touched = new Set();
        while (running.length > 0 && spans[running[0]][1] === now) {
            const i = pop(running, sooner);
            const host = hosts.get(files[i].host);
            host.idle++;
            touched.add(host);
            for (const j of waitsFor[i]) if (--left[j] === 0) found.push(j);
        }
        for (const i of found) {
            const host = hosts.get(files[i].host);
            host.waiting.push(i);
            touched.add(host);
        }
        found = [];
        for (const host of touched) {
            while (host.waiting.length > 0 && (host.idle > 0 || host.open < LIMIT)) {
                host.waiting.sort((a, b) => files[b].priority - files[a].priority || b - a);
                const i = host.waiting.pop();
                let end = now + files[i].ms;
                if (host.idle > 0) {
                    host.idle--;
                } else {
                    host.open++;
                    opened++;
                    end += setup;
                }
                spans[i] = [now, end];
                push(running, i, sooner);
            }
        }
        if (running.length === 0) break;
        now = spans[running[0]][1];
    }
    return { spans, opened };
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const [n, setup] = rows[0].split(" ").map(Number);
const files = rows.slice(1, n + 1).map((row) => {
    const [host, ms, priority, needs] = row.split(" ");
    return { host, ms: Number(ms), priority: Number(priority), needs: needs === "-" ? [] : needs.split(",").map(Number) };
});
const { spans, opened } = loadPage(setup, files);
let last = 0;
for (const span of spans) last = Math.max(last, span[1]);
console.log(spans.map((span) => span.join(" ")).join("\n") + `\n${last} ${opened}`);
