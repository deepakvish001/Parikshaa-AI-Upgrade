const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of lit patches after each press.
function litBlocks(n, presses) {
  const on = new Set();
  let patches = 0;
  return presses.map((x) => {
    const joined = (on.has(x - 1) ? 1 : 0) + (on.has(x + 1) ? 1 : 0);
    if (on.delete(x)) {
      patches += joined - 1;
    } else {
      on.add(x);
      patches += 1 - joined;
    }
    return patches;
  });
}

let at = 1;
const out = [];
for (let k = 0; k < data[0]; k++) {
  const n = data[at], q = data[at + 1];
  out.push(litBlocks(n, data.slice(at + 2, at + 2 + q)).join(" "));
  at += 2 + q;
}
console.log(out.join("\n"));
