const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n and p are Numbers, t is a BigInt. Return [place, still] as BigInts.
function drillSpot(n, p, t) {
  const size = BigInt(n);
  const start = p % 2 === 1 ? BigInt(p - 1) : 2n * size - BigInt(p);
  const end = start + t;
  const step = end % (2n * size);
  const place = step < size ? step + 1n : 2n * size - step;
  return [place, end / size - start / size];
}

const n = Number(data[0]);
const out = [];
for (let k = 0; k < Number(data[1]); k++) {
  const answer = drillSpot(n, Number(data[2 + 2 * k]), BigInt(data[3 + 2 * k]));
  out.push(answer[0] + " " + answer[1]);
}
console.log(out.join("\n"));
