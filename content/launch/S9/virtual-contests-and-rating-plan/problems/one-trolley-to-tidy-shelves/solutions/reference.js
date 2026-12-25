const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] parcels are on shelf i now, b[i] are wanted (0-based). Return the fewest steps.
function minSteps(n, c, a, b) {
  let last = 0;
  for (let i = 0; i < n; i++) if (a[i] !== b[i]) last = i;
  let total = 0;
  let surplus = 0;
  for (let i = 0; i < last; i++) {
    surplus += a[i] - b[i];
    const trips = Math.max(1, Math.ceil(Math.abs(surplus) / c));
    total += 2 * trips;
  }
  return total;
}

const n = data[0];
const c = data[1];
console.log(String(minSteps(n, c, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n))));
