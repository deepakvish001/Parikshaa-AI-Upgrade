const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Parcels are loaded in order. glass[i] is "1" or "0". Return the trolleys needed, or -1.
function trolleysNeeded(W, c, weight, glass) {
  let used = 0;
  let load = 0;
  let items = 0;
  let closed = true;
  for (let i = 0; i < weight.length; i++) {
    const w = weight[i];
    if (w > W) return -1;
    if (closed || load + w > W || items === c) {
      used++;
      load = 0;
      items = 0;
    }
    load += w;
    items++;
    closed = glass[i] === "1";
  }
  return used;
}

const n = Number(data[0]);
const weight = data.slice(3, 3 + n).map(Number);
console.log(trolleysNeeded(Number(data[1]), Number(data[2]), weight, data[3 + n]));
