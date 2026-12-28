function runWindow(n, w, d, limit, lost) {
    // TODO: your code here
    return [0, 0, 0];
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const out = [];
    for (let i = 1; i <= Number(rows[0]); i++) {
        const [n, w, d, limit, k, ...lost] = rows[i].trim().split(" ").map(Number);
        out.push(runWindow(n, w, d, limit, lost).join(" "));
    }
    console.log(out.join("\n"));
}

main();
