const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Booking i + 1 carries people[i] from from[i] to to[i]. Return its number, 0 or -1.
function bookingToCancel(n, c, from, to, people) {
    const m = people.length;
    const change = new Array(n + 1).fill(0);
    for (let i = 0; i < m; i++) {
        change[from[i]] += people[i];
        change[to[i]] -= people[i];
    }
    let load = 0, excess = 0, first = 0, last = 0;
    for (let leg = 1; leg < n; leg++) {
        load += change[leg];
        if (load > c) {
            if (!first) first = leg;
            last = leg;
            excess = Math.max(excess, load - c);
        }
    }
    if (!first) return 0;
    let best = -1;
    for (let i = 0; i < m; i++) {
        if (from[i] <= first && to[i] > last && people[i] >= excess) {
            if (best === -1 || people[i] < people[best - 1]) best = i + 1;
        }
    }
    return best;
}

const n = data[0], m = data[1], c = data[2];
const from = [], to = [], people = [];
for (let i = 0; i < m; i++) {
    from.push(data[3 + 3 * i]);
    to.push(data[4 + 3 * i]);
    people.push(data[5 + 3 * i]);
}
console.log(bookingToCancel(n, c, from, to, people));
