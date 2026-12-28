class Listener {
    constructor() {
        this.next = 1;
        this.held = new Map();
    }

    udp(number, word) {
        return [word];
    }

    tcp(number, word) {
        this.list = this.list ?? [];
        if (number >= this.next && !this.list.some((p) => p[0] === number)) this.list.push([number, word]);
        this.list.sort((a, b) => a[0] - b[0]);
        const given = [];
        while (this.list.length > 0 && this.list[0][0] === this.next) {
            given.push(this.list.shift()[1]);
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
