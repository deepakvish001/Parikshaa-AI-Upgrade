function unpack(pieces) {
    // TODO: your code here
    return ["", 0];
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const out = [];
    for (let i = 1; i <= Number(rows[0]); i++) {
        const pieces = [];
        for (const m of rows[i].matchAll(/([a-z_]+)|\((\d+),(\d+)\)/g)) {
            pieces.push(m[1] !== undefined ? m[1] : [Number(m[2]), Number(m[3])]);
        }
        const answer = unpack(pieces);
        out.push(answer === null ? "broken" : answer.join(" "));
    }
    console.log(out.join("\n"));
}

main();
