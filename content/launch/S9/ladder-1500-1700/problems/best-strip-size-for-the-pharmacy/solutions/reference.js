const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestStrip(n, h, a) {
  let top = 0;
  for (const x of a) top = Math.max(top, x);
  const atLeast = new Int32Array(top + 2);
  for (const x of a) atLeast[x]++;
  for (let v = top; v > 0; v--) atLeast[v] += atLeast[v + 1];
  let bestSize = 0, bestCost = -1;
  for (let s = 1; s <= top; s++) {
    let strips = 0;
    for (let v = 1; v <= top; v += s) strips += atLeast[v];
    const cost = strips * (s + h);
    if (bestCost < 0 || cost < bestCost) {
      bestSize = s;
      bestCost = cost;
    }
  }
  return [bestSize, bestCost];
}

const n = data[0], h = data[1];
console.log(bestStrip(n, h, data.slice(2)).join(" "));
