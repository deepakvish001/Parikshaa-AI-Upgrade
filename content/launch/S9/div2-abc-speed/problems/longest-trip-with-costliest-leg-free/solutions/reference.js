const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// fare[i] is the fare of leg i. Return the longest number of legs she can ride.
function longestTrip(n, b, fare) {
    const big = new Array(n);
    let head = 0, tail = 0, left = 0, best = 0, total = 0;
    for (let right = 0; right < n; right++) {
        total += fare[right];
        while (tail > head && fare[big[tail - 1]] <= fare[right]) tail--;
        big[tail++] = right;
        while (total - fare[big[head]] > b) {
            total -= fare[left];
            if (big[head] === left) head++;
            left++;
        }
        best = Math.max(best, right - left + 1);
    }
    return best;
}

console.log(longestTrip(data[0], data[1], data.slice(2)));
