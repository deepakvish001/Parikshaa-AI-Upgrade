// helpers of your own can go here

function answer(request, table) {
    // TODO: your code here
    return [0, 0];
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const out = [];
    let at = 1;
    for (let i = 0; i < Number(rows[0]); i++) {
        const [tag, changed, size, q] = rows[at++].split(" ");
        for (let j = 0; j < Number(q); j++) {
            const [method, k] = rows[at++].split(" ");
            const request = { method, ifMatch: null, ifNoneMatch: null, since: null };
            for (let h = 0; h < Number(k); h++) {
                const row = rows[at++];
                const cut = row.indexOf(": ");
                const name = row.slice(0, cut);
                const value = row.slice(cut + 2);
                if (name === "If-Match") request.ifMatch = value;
                if (name === "If-None-Match") request.ifNoneMatch = value;
                if (name === "If-Modified-Since") request.since = Number(value);
            }
            out.push(answer(request, { tag, changed: Number(changed), size: Number(size) }).join(" "));
        }
    }
    console.log(out.join("\n"));
}

main();
