const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// L and R are BigInt. Return the single digit (1..9).
function stripDigit(L, R) {
  const ends = (L % 9n + R % 9n) % 9n;
  const many = (R - L + 1n) % 9n;
  const rest = (ends * many * 5n) % 9n;
  return rest === 0n ? 9 : Number(rest);
}

const out = [];
for (let k = 0; k < Number(data[0]); k++) out.push(stripDigit(BigInt(data[1 + 2 * k]), BigInt(data[2 + 2 * k])));
console.log(out.join("\n"));
