class Listener {
    constructor() {
        this.next = 1;
        this.held = new Map();
    }

    udp(number, word) {
        this.heard = this.heard ?? new Set();
        if (this.heard.has(number)) return [];
        this.heard.add(number);
        return [word];
    }

    tcp(number, word) {
        if (number >= this.next) this.held.set(number, word);
        const given = [];
        while (this.held.has(this.next)) {
            given.push(this.held.get(this.next));
            this.held.delete(this.next);
            this.next++;
        }
        return given;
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
