const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function subsetSums(items) {
  let sums = Float64Array.of(0);
  for (const x of items) {
    const size = sums.length;
    const merged = new Float64Array(size * 2);
    let a = 0, b = 0;
    for (let k = 0; k < merged.length; k++) {
      if (b >= size || (a < size && sums[a] <= sums[b] + x)) merged[k] = sums[a++];
      else merged[k] = sums[b++] + x;
    }
    sums = merged;
  }
  return sums;
}
function countPlans(n, X, Y, d) {
  const whole = d.reduce((a, b) => a + b, 0);
  const half = Math.floor(n / 2);
  const left = subsetSums(d.slice(0, half));
  const right = subsetSums(d.slice(half));
  const ways = [X + Y, X - Y].map((target) => {
    if (Math.abs(target) > whole || Math.abs(whole + target) % 2 !== 0) return 0;
    const need = (whole + target) / 2;
    let low = right.length;
    let high = right.length;
    let found = 0;
    for (const s of left) {
      while (low > 0 && right[low - 1] >= need - s) low--;
      while (high > 0 && right[high - 1] > need - s) high--;
      found += high - low;
    }
    return found;
  });
  // the product can pass 2^53
  return BigInt(ways[0]) * BigInt(ways[1]);
}

const [n, X, Y] = data;
console.log(String(countPlans(n, X, Y, data.slice(3, 3 + n))));
