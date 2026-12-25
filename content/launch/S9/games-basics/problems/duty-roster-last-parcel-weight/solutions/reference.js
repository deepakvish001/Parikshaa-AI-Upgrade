const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return for each target the fewest L to H changes, or -1.
function flipsNeeded(weights, roster, targets) {
  const order = Int32Array.from(weights).sort();
  let heavy = 0;
  for (const c of roster) if (c === "H") heavy++;
  return targets.map((target) => {
    let low = 0, high = order.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (order[mid] < target) low = mid + 1;
      else high = mid;
    }
    return low === order.length ? -1 : Math.max(0, low - heavy);
  });
}

const n = Number(data[0]), q = Number(data[1]);
const weights = data.slice(2, 2 + n).map(Number);
console.log(flipsNeeded(weights, data[2 + n], data.slice(3 + n, 3 + n + q).map(Number)).join(" "));
