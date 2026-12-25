const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// gap[i] is the track after station i + 1. Return the number of pairs.
function exactRidePairs(n, d, gap) {
    let total = 0;
    const places = [];
    for (const step of gap) {
        places.push(total);
        total += step;
    }
    if (2 * d > total) return 0;
    const present = new Set(places);
    let pairs = 0;
    for (const p of places) {
        if (present.has((p + d) % total)) pairs++;
    }
    if (2 * d === total) pairs /= 2;
    return pairs;
}

console.log(String(exactRidePairs(data[0], data[1], data.slice(2))));
