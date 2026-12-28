function joinPieces(total, pieces) {
    const place = new Array(total + 1).fill(null);
    for (const [number, text] of pieces) place[number] = text;
    const missing = [];
    for (let i = 1; i <= total; i++) if (place[i] === null) missing.push(i);
    if (missing.length > 0) return "missing " + missing.join(" ");
    return pieces.sort((a, b) => a[0] - b[0]).map((p) => p[1]).join("");
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const out = [];
let at = 1;
for (let c = Number(rows[0]); c > 0; c--) {
    const [total, k] = rows[at++].split(" ").map(Number);
    const pieces = [];
    for (let i = 0; i < k; i++) {
        const [number, text] = rows[at++].split(" ");
        pieces.push([Number(number), text]);
    }
    out.push(joinPieces(total, pieces));
}
console.log(out.join("\n"));
