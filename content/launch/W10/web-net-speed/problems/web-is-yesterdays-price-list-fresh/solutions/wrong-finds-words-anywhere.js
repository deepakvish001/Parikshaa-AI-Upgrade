function checkCopy(place, age, passed, control) {
    const table = new Map();
    for (const piece of control.split(",")) {
        const [name, value] = piece.trim().split("=");
        table.set(name.toLowerCase(), value);
    }
    const text = control.toLowerCase();
    if (text.includes("no-store")) return "not stored";
    if (place === "shared" && text.includes("private")) return "not stored";
    if (text.includes("no-cache")) return "ask";
    let life = table.has("max-age") ? Number(table.get("max-age")) : -1;
    if (place === "shared" && table.has("s-maxage")) life = Number(table.get("s-maxage"));
    return age + passed < life ? "use" : "ask";
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const out = [];
    for (let i = 1; i <= Number(rows[0]); i++) {
        const [place, age, passed, ...rest] = rows[i].split(" ");
        const control = rest.join(" ");
        out.push(checkCopy(place, Number(age), Number(passed), control === "-" ? "" : control));
    }
    console.log(out.join("\n"));
}

main();
