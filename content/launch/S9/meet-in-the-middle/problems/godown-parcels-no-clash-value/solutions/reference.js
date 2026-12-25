const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs[k] holds the two clashing parcels of line k. Return [value, number of sets].
function bestTruck(n, v, pairs) {
  const half = Math.floor(n / 2);
  const rest = n - half;
  // for a first-half parcel: enemies in its half and in the second half; for the others: enemies in the second half
  const near = new Array(half).fill(0);
  const far = new Array(n).fill(0);
  for (const [p, q] of pairs) {
    for (const [a, b] of [[p - 1, q - 1], [q - 1, p - 1]]) {
      if (b >= half) far[a] |= 1 << (b - half);
      else if (a < half) near[a] |= 1 << b;
    }
  }
  const best = new Float64Array(1 << rest);
  const ways = new Float64Array(1 << rest);
  ways[0] = 1;
  for (let i = 0; i < rest; i++) {
    const clash = far[half + i];
    for (let mask = 0; mask < 1 << i; mask++) {
      const keep = mask & ~clash;
      let top = best[mask];
      let number = ways[mask];
      const take = best[keep] + v[half + i];
      if (take > top) {
        top = take;
        number = ways[keep];
      } else if (take === top) {
        number += ways[keep];
      }
      best[(1 << i) | mask] = top;
      ways[(1 << i) | mask] = number;
    }
  }
  let answer = 0;
  let count = 0;
  for (let used = 0; used < 1 << half; used++) {
    let total = 0;
    let free = (1 << rest) - 1;
    let clean = true;
    for (let i = 0; i < half; i++) {
      if (!((used >> i) & 1)) continue;
      if (near[i] & used) {
        clean = false;
        break;
      }
      total += v[i];
      free &= ~far[i];
    }
    if (!clean) continue;
    const whole = total + best[free];
    if (whole > answer) {
      answer = whole;
      count = ways[free];
    } else if (whole === answer) {
      count += ways[free];
    }
  }
  return [answer, count];
}

const [n, m] = data;
const pairs = [];
for (let k = 0; k < m; k++) pairs.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
console.log(bestTruck(n, data.slice(2, 2 + n), pairs).join(" "));
