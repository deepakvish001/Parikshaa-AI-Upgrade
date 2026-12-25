const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function buildNetwork(n, d, l) {
  const extra = l - 2;
  let spare = n - d - 1;
  const reach = Math.floor(d / 2);
  if (extra < 0 || spare < extra || spare > extra * reach) return [];
  const edges = [];
  for (let i = 1; i <= d; i++) edges.push([i, i + 1]);
  const middle = reach + 1;
  let room = d + 2;
  for (let branch = 0; branch < extra; branch++) {
    const length = Math.min(reach, spare - (extra - branch - 1));
    spare -= length;
    let last = middle;
    for (let s = 0; s < length; s++) {
      edges.push([last, room]);
      last = room;
      room++;
    }
  }
  return edges;
}

const edges = buildNetwork(data[0], data[1], data[2]);
console.log(edges.length === 0 ? "-1" : edges.map((e) => e.join(" ")).join("\n"));
