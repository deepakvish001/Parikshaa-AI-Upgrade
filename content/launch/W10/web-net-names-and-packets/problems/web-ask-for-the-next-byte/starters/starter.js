function askNext(first, segments) {
    // TODO: your code here
    return segments.map(() => [first, 0]);
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const [n, first] = rows[0].split(" ").map(Number);
    const segments = [];
    for (let i = 1; i <= n; i++) segments.push(rows[i].split(" ").map(Number));
    console.log(askNext(first, segments).map((pair) => pair.join(" ")).join("\n"));
}

main();
