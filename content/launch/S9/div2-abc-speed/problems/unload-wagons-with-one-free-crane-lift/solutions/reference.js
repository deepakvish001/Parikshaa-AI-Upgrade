const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// hours[i] to empty wagon i, rate[i] rupees per waiting hour. Return the least total.
function smallestFine(n, hours, rate) {
    const order = [];
    let later = 0;
    for (let i = 0; i < n; i++) {
        order.push(i);
        later += rate[i];
    }
    order.sort((a, b) => hours[a] * rate[b] - hours[b] * rate[a]);
    let clock = 0, total = 0, saved = 0;
    for (const i of order) {
        clock += hours[i];
        later -= rate[i];
        total += clock * rate[i];
        saved = Math.max(saved, clock * rate[i] + hours[i] * later);
    }
    return total - saved;
}

const n = data[0];
const hours = [], rate = [];
for (let i = 0; i < n; i++) {
    hours.push(data[1 + 2 * i]);
    rate.push(data[2 + 2 * i]);
}
console.log(String(smallestFine(n, hours, rate)));
