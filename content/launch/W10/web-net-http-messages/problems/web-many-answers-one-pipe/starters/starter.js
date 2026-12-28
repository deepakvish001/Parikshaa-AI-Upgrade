class ReplyReader {
    constructor(methods) {
        // TODO: your code here
    }

    feed(text) {
        // TODO: your code here
        return [];
    }
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const p = Number(rows[0].split(" ")[1]);
    const reader = new ReplyReader(rows[1].split(" "));
    const out = [];
    for (let i = 1; i <= p; i++) {
        for (const answer of reader.feed(JSON.parse(rows[i + 1]))) out.push(`${i} ${answer.status} ${JSON.stringify(answer.body)}`);
    }
    out.push(`answers ${out.length}`);
    console.log(out.join("\n"));
}

main();
