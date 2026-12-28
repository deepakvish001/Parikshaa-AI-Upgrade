function chooseForm(accept, forms) {
    // TODO: your code here
    return "406";
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const out = [];
    for (let c = 0; c < Number(rows[0]); c++) out.push(chooseForm(rows[1 + 2 * c], rows[2 + 2 * c].split(" ")));
    console.log(out.join("\n"));
}

main();
