const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// attempts is a list of [minute, drill, result]. Return [cleared, penalty].
function drillScore(f, attempts) {
  const fails = new Map();
  const cleared = new Set();
  let total = 0n;
  for (const [minute, drill, result] of attempts) {
    if (cleared.has(drill)) continue;
    if (result === "FAIL") {
      fails.set(drill, (fails.get(drill) || 0) + 1);
    } else if (result === "PASS") {
      cleared.add(drill);
      total += BigInt(minute) + BigInt(f) * BigInt(fails.get(drill) || 0);
    }
  }
  return [cleared.size, total];
}

let at = 1;
const out = [];
for (let k = 0; k < Number(data[0]); k++) {
  const n = Number(data[at]), f = Number(data[at + 1]);
  at += 2;
  const attempts = [];
  for (let i = 0; i < n; i++, at += 3) attempts.push([Number(data[at]), data[at + 1], data[at + 2]]);
  out.push(drillScore(f, attempts).join(" "));
}
console.log(out.join("\n"));
