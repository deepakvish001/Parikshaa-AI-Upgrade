const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the sum of v * v over all periods, modulo 1000000007.
function totalStrain(n, f) {
  const prefix = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ f[i];
  let total = 0n;
  for (let i = 0; i < 20; i++) {
    for (let j = 0; j < 20; j++) {
      const seen = [0, 0, 0, 0];
      for (let t = 0; t <= n; t++) seen[((prefix[t] >> i) & 1) * 2 + ((prefix[t] >> j) & 1)]++;
      const pairs = BigInt(seen[0]) * BigInt(seen[3]) + (i === j ? 0n : BigInt(seen[1]) * BigInt(seen[2]));
      total += pairs << BigInt(i + j);
    }
  }
  return total % 1000000007n;
}

console.log(String(totalStrain(data[0], data.slice(1))));
