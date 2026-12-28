function joinPieces(total, pieces) {
    // TODO: your code here
    return "";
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
