function chooseForm(accept, forms) {
    if (accept === "") return forms[0];
    const weights = new Map();
    for (const item of accept.toLowerCase().split(",")) {
        const [range, q] = item.split(";").map((x) => x.trim());
        weights.set(range, q === undefined ? 1 : Number(q.slice(2)));
    }
    let best = 0;
    let answer = "406";
    for (const form of forms) {
        const exact = form.toLowerCase();
        const kind = exact.slice(0, exact.indexOf("/"));
        const weight = Math.max(weights.get(exact) ?? 0, weights.get(kind + "/*") ?? 0, weights.get("*/*") ?? 0);
        if (weight > best) {
            best = weight;
            answer = form;
        }
    }
    return answer;
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const out = [];
    for (let c = 0; c < Number(rows[0]); c++) out.push(chooseForm(rows[1 + 2 * c], rows[2 + 2 * c].split(" ")));
    console.log(out.join("\n"));
}

main();
