const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestMoves(s, t) {
  let total = 0;
  const n = s.length;
  for (let side = 0; side < 2; side++) {
    let j = side;
    for (let i = side; i < n; i += 2) {
      if (s[i] === ".") continue;
      while (j < n && t[j] === ".") j += 2;
      if (j >= n || s[i] !== t[j]) return -1;
      total += Math.abs(i - j) / 2;
      j += 2;
    }
    while (j < n && t[j] === ".") j += 2;
    if (j < n) return -1;
  }
  return total;
}

console.log(String(fewestMoves(data[0], data[1])));
