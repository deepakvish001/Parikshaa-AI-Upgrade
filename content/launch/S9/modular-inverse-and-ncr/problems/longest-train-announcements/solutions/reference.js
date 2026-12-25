const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;

// a * b mod MOD without losing digits
function mulMod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// Return the expected sum of the announced lengths, mod 1000000007.
function announcedCoaches(n, a) {
  const inverse = new Array(n + 1).fill(1);
  for (let i = 2; i <= n; i++) inverse[i] = mulMod(MOD - Math.floor(MOD / i), inverse[MOD % i]);
  a.sort((x, y) => x - y);
  let total = 0, share = 0;
  for (let i = 0; i < n; i++) {
    if (i === 0 || a[i] !== a[i - 1]) share = inverse[n - i];
    total = (total + mulMod(a[i] % MOD, share)) % MOD;
  }
  return total;
}

console.log(announcedCoaches(data[0], data.slice(1)));
