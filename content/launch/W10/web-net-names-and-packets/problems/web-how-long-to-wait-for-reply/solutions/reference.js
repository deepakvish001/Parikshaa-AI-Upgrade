class WaitTimer {
    constructor() {
        this.srtt = null;
        this.rttvar = 0;
        this.rto = 1000;
    }

    reply(ms, sentAgain) {
        if (sentAgain) return;
        if (this.srtt === null) {
            this.srtt = ms;
            this.rttvar = ms / 2;
        } else {
            this.rttvar = 0.75 * this.rttvar + 0.25 * Math.abs(this.srtt - ms);
            this.srtt = 0.875 * this.srtt + 0.125 * ms;
        }
        this.rto = Math.min(60000, Math.max(1000, this.srtt + 4 * this.rttvar));
    }

    timeout() {
        this.rto = Math.min(60000, this.rto * 2);
    }

    wait() {
        return this.rto;
    }
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const n = Number(rows[0]);
    const timer = new WaitTimer();
    const out = [];
    for (let i = 1; i <= n; i++) {
        const [word, ms] = rows[i].trim().split(" ");
        if (word === "timeout") timer.timeout();
        else timer.reply(Number(ms), word === "again");
        out.push(timer.wait().toFixed(6));
    }
    console.log(out.join("\n"));
}

main();
