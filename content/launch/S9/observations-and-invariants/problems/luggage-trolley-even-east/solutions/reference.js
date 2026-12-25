const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the mark after n seconds, as a BigInt.
function trolleyMark(x, n) {
  let v = BigInt(x) + (x % 2 === 0 ? 4n : -4n) * BigInt(Math.floor(n / 4));
  for (let i = n - (n % 4) + 1; i <= n; i++) {
    const step = BigInt(i) * BigInt(i);
    v = v % 2n === 0n ? v + step : v - step;
  }
  return v;
}

const out = [];
for (let k = 0; k < data[0]; k++) out.push(String(trolleyMark(data[1 + 2 * k], data[2 + 2 * k])));
console.log(out.join("\n"));
