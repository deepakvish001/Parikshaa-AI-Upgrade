class Shops {
    constructor(delay, origin, room) {
        // TODO: your code here
    }
    setOpen(shop, open) {}
    get(town, song) {
        return null;
    }
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const [m, s, room, q] = rows[0].split(" ").map(Number);
    const delay = [];
    for (let i = 0; i < m; i++) delay.push(rows[1 + i].split(" ").map(Number));
    const origin = rows[1 + m].split(" ").map(Number);
    const shops = new Shops(delay, origin, room);
    const out = [];
    for (let i = 0; i < q; i++) {
        const [word, a, b] = rows[2 + m + i].split(" ");
        if (word === "get") {
            const answer = shops.get(Number(a), Number(b));
            out.push(answer === null ? "closed" : answer[0] + (answer[1] ? " hit " : " miss ") + answer[2]);
        } else {
            shops.setOpen(Number(a), word === "open");
        }
    }
    console.log(out.join("\n"));
}

main();
