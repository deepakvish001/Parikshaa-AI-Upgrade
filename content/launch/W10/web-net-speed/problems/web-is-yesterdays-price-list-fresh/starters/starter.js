function checkCopy(place, age, passed, control) {
    // TODO: your code here
    return "";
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
