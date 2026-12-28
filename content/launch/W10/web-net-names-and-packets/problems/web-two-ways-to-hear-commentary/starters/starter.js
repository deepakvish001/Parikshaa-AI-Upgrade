class Listener {
    // TODO: your code here
    constructor() {}
    udp(number, word) {
        return [];
    }
    tcp(number, word) {
        return [];
    }
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const listener = new Listener();
const show = (words) => (words.length > 0 ? words.join(" ") : "-");
const out = [];
for (let i = 1; i <= Number(rows[0]); i++) {
    const [number, word] = rows[i].split(" ");
    const radio = show(listener.udp(Number(number), word));
    const text = show(listener.tcp(Number(number), word));
    out.push(`udp ${radio} | tcp ${text}`);
}
console.log(out.join("\n"));
