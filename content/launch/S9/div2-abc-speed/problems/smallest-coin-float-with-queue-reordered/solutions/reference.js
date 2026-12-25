const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// give[i] coins leave the drawer, then take[i] come in. Return the smallest start.
function smallestFloat(n, give, take) {
    const gain = [], loss = [];
    for (let i = 0; i < n; i++) {
        (take[i] >= give[i] ? gain : loss).push([give[i], take[i]]);
    }
    gain.sort((a, b) => a[0] - b[0]);
    loss.sort((a, b) => b[1] - a[1]);
    let balance = 0, start = 0;
    for (const [out, back] of gain.concat(loss)) {
        start = Math.max(start, out - balance);
        balance += back - out;
    }
    return start;
}

const n = data[0];
const give = [], take = [];
for (let i = 0; i < n; i++) {
    give.push(data[1 + 2 * i]);
    take.push(data[2 + 2 * i]);
}
console.log(String(smallestFloat(n, give, take)));
