const data = require("fs").readFileSync(0, "utf8").trim();

function countPieces(s) {
  const seen = [1, 0, 0];
  let r = 0;
  let total = 0;
  for (const ch of s) {
    r = (r + Number(ch)) % 3;
    if (ch === "0" || ch === "5") total += seen[r];
    seen[r]++;
  }
  return total;
}

console.log(String(countPieces(data)));
