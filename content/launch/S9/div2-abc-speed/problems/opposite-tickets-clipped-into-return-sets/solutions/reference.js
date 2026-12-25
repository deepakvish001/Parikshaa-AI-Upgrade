const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Ticket i goes from from[i] to to[i]. Return the largest number of return sets.
function returnSets(n, from, to) {
    const waiting = new Map();
    let sets = 0;
    for (let i = 0; i < n; i++) {
        const back = to[i] * 10000000 + from[i];
        if (waiting.get(back) > 0) {
            waiting.set(back, waiting.get(back) - 1);
            sets++;
        } else {
            const key = from[i] * 10000000 + to[i];
            waiting.set(key, (waiting.get(key) || 0) + 1);
        }
    }
    return sets;
}

const n = data[0];
const from = [], to = [];
for (let i = 0; i < n; i++) {
    from.push(data[1 + 2 * i]);
    to.push(data[2 + 2 * i]);
}
console.log(returnSets(n, from, to));
