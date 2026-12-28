// Write the class WaitTimer here.
class WaitTimer {
    reply(ms, sentAgain) {}
    timeout() {}
    wait() {
        return 1000;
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
