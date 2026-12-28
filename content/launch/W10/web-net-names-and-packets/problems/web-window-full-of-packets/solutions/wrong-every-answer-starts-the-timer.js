function runWindow(n, w, d, limit, lost) {
    const gone = new Set(lost);
    const packets = []; // packets[t]: the packet that left at tick t and will arrive, or 0
    const answers = []; // answers[t]: the acknowledgement sent at tick t, or 0
    const has = new Uint8Array(n + 2);
    let missing = 1;
    let base = 1;
    let fresh = 1;
    let sent = 0;
    let most = 0;
    let started = -1; // -1: the timer is off
    for (let t = 0; ; t++) {
        let answer = 0;
        const here = t >= d ? packets[t - d] : 0;
        if (here > 0) {
            has[here] = 1;
            while (has[missing]) missing++;
            answer = missing;
        }
        answers.push(answer);
        const got = t >= d ? answers[t - d] : 0;
        if (got > base) {
            base = got;
            if (base > n) return [t, sent, most];
            started = fresh > base ? t : -1;
        }
        if (got > 0 && got === base && started >= 0) started = t;
        let packet = 0;
        if (started >= 0 && t - started >= limit) {
            packet = base;
            started = t;
        } else if (fresh <= n && fresh < base + w) {
            packet = fresh++;
            if (started < 0) started = t;
        }
        if (packet > 0) {
            sent++;
            if (gone.has(sent)) packet = 0;
        }
        packets.push(packet);
        most = Math.max(most, fresh - base);
    }
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const out = [];
    for (let i = 1; i <= Number(rows[0]); i++) {
        const [n, w, d, limit, k, ...lost] = rows[i].trim().split(" ").map(Number);
        out.push(runWindow(n, w, d, limit, lost).join(" "));
    }
    console.log(out.join("\n"));
}

main();
