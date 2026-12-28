function loadPage(setup, files) {
    // TODO: your code here
    return { spans: files.map(() => [0, 0]), opened: 0 };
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
