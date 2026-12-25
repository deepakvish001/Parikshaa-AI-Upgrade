const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of pairs whose XOR is larger than both tags.
function countPairs(n, a) {
  const top = new Array(32).fill(0);
  for (const x of a) top[32 - Math.clz32(x)]++;
  let total = 0;
  for (const x of a) {
    const len = 32 - Math.clz32(x);
    for (let l = 1; l < len; l++) if (!((x >> (l - 1)) & 1)) total += top[l];
  }
  return total;
}

console.log(String(countPairs(data[0], data.slice(1))));
