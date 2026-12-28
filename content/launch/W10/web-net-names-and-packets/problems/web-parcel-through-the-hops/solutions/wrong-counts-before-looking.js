function carry(tables, start, address, limit) {
    let router = start;
    while (true) {
        limit -= 1;
        if (limit === 0) return [router, "hop limit"];
        let best = null;
        for (const line of tables[router]) {
            const size = 2 ** (32 - line.length);
            const covers = Math.floor(address / size) === Math.floor(line.block / size);
            if (covers && (best === null || line.length > best.length)) best = line;
        }
        if (best === null) return [router, "no route"];
        if (best.next === "here") return [router, "delivered"];
        router = best.next;
    }
}

// "10.0.0.1" as one whole number from 0 to 2^32 - 1
function toNumber(text) {
    return text.split(".").reduce((sum, part) => sum * 256 + Number(part), 0);
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const [r, q] = rows[0].split(" ").map(Number);
    let at = 1;
    const tables = [[]];
    for (let i = 1; i <= r; i++) {
        const m = Number(rows[at++]);
        const lines = [];
        for (let j = 0; j < m; j++) {
            const [text, target] = rows[at++].trim().split(" ");
            const [block, length] = text.split("/");
            lines.push({
                block: toNumber(block),
                length: Number(length),
                next: target === "here" ? "here" : Number(target),
            });
        }
        tables.push(lines);
    }
    const out = [];
    for (let i = 0; i < q; i++) {
        const [start, address, limit] = rows[at++].trim().split(" ");
        out.push(carry(tables, Number(start), toNumber(address), Number(limit)).join(" "));
    }
    console.log(out.join("\n"));
}

main();
