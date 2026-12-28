// block: a text like "10.4.6.77/26", addresses: an array of texts
function floorBlock(block, addresses) {
  // TODO: your code here
  return { first: "0.0.0.0", last: "0.0.0.0", size: 0, inside: addresses.map(() => false) };
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const t = Number(lines[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const got = floorBlock(lines[1 + 3 * i], lines[3 + 3 * i].split(" "));
  out.push(got.first + " " + got.last + " " + got.size);
  out.push(got.inside.map((x) => (x ? "yes" : "no")).join(" "));
}
console.log(out.join("\n"));
