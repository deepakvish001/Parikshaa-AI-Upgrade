function unpack(pieces) {
    const text = [];
    let cost = 0;
    for (const piece of pieces) {
        if (typeof piece === "string") {
            for (const c of piece) text.push(c);
            cost += piece.length;
            continue;
        }
        const [back, length] = piece;
        if (back > text.length) return null;
        for (let i = 0; i < length; i++) {
            text.push(text[text.length - back]);
        }
        cost += String(back).length + String(length).length + 1;
    }
    return [text.join(""), text.length - cost];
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
