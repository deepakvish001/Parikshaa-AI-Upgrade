const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n wrestlers, k losses put one out, m bouts (all BigInt). Return the champion's losses or -1n.
function championLosses(n, k, m) {
  const lost = m - (n - 1n) * k;
  if (lost >= 0n && lost < k) return lost;
  return -1n;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  out.push(String(championLosses(BigInt(data[3 * i + 1]), BigInt(data[3 * i + 2]), BigInt(data[3 * i + 3]))));
}
console.log(out.join("\n"));
