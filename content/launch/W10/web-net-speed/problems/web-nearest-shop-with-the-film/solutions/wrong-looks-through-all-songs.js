class Shops {
    constructor(delay, origin, room) {
        this.delay = delay;
        this.origin = origin;
        this.room = room;
        this.open = origin.map(() => true);
        this.songs = origin.map(() => new Map()); // the song asked for last is at the end
    }

    setOpen(shop, open) {
        this.open[shop] = open;
    }

    get(town, song) {
        const row = this.delay[town];
        let shop = -1;
        for (let j = 0; j < row.length; j++) {
            if (this.open[j] && (shop < 0 || row[j] < row[shop])) shop = j;
        }
        if (shop < 0) return null;
        const songs = this.songs[shop];
        const hit = songs.has(song);
        this.now = (this.now || 0) + 1;
        if (!hit && songs.size === this.room) {
            let oldest = null;
            let least = Infinity;
            for (const [name, time] of songs) {
                if (time < least) {
                    least = time;
                    oldest = name;
                }
            }
            songs.delete(oldest);
        }
        songs.set(song, this.now);
        return [shop, hit, row[shop] + (hit ? 0 : this.origin[shop])];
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
