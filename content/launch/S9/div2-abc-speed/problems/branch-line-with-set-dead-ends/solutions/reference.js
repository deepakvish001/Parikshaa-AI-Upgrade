const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return an array of n - 1 pairs, or null.
function buildLine(n, D, L) {
  const extra = n - D - 1, branches = L - 2, half = Math.floor(D / 2);
  if (branches > extra || branches * half < extra) return null;
  const edges = [];
  for (let v = 1; v <= D; v++) edges.push([v, v + 1]);
  let node = D + 1;
  for (let i = 0; i < branches; i++) {
    const length = Math.floor(extra / branches) + (i < extra % branches ? 1 : 0);
    let at = half + 1;
    for (let j = 0; j < length; j++) {
      node++;
      edges.push([at, node]);
      at = node;
    }
  }
  return edges;
}

const edges = buildLine(data[0], data[1], data[2]);
console.log(edges === null ? "-1" : edges.map((e) => e[0] + " " + e[1]).join("\n"));
