function chooseForm(accept, forms) {
    if (accept === "") return forms[0];
    const weights = new Map();
    for (const item of accept.toLowerCase().split(",")) {
        const [range, q] = item.split(";").map((x) => x.trim());
        weights.set(range, q === undefined ? 1 : Number(q.slice(2)));
    }
    let best = 0;
    let answer = "406";
    const place = (form) => {
        const keys = [...weights.keys()];
        const name = form.toLowerCase();
        return keys.indexOf([name, name.split("/")[0] + "/*", "*/*"].find((x) => weights.has(x)));
    };
    for (const form of [...forms].sort((a, b) => place(a) - place(b))) {
        const exact = form.toLowerCase();
        const kind = exact.slice(0, exact.indexOf("/"));
        const weight = weights.get(exact) ?? weights.get(kind + "/*") ?? weights.get("*/*") ?? 0;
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
