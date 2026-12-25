const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a and b hold the wagon lengths from the wall. Return [spots, longest walk].
function gangwaySpots(n, m, a, b) {
    let i = 0, j = 0;
    let left = a[0], right = b[0];
    let spots = 0, longest = 0, last = 0;
    while (i < n - 1 && j < m - 1) {
        if (left < right) {
            left += a[++i];
        } else if (right < left) {
            right += b[++j];
        } else {
            spots++;
            longest = Math.max(longest, left - last);
            last = left;
            left += a[++i];
            right += b[++j];
        }
    }
    return [spots, longest];
}

const n = data[0], m = data[1];
console.log(gangwaySpots(n, m, data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
