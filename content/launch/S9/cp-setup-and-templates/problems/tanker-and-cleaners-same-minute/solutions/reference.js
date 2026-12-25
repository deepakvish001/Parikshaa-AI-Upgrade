const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the first minute at which both arrive, or -1.
function firstTogether(s1, p1, s2, p2) {
  const start = Math.max(s1, s2);
  let minute = s1 + Math.ceil((start - s1) / p1) * p1;
  for (let i = 0; i < p2; i++, minute += p1) {
    if ((minute - s2) % p2 === 0) return minute;
  }
  return -1;
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(firstTogether(...data.slice(1 + 4 * i, 5 + 4 * i)));
console.log(out.join("\n"));
