const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// steps a and b, the shed is 0..W by 0..H. Return the number of reachable tiles (a BigInt).
function countTiles(a, b, W, H) {
  let g = a, rest = b;
  while (rest) {
    [g, rest] = [rest, g % rest];
  }
  const columns = BigInt(Math.floor(W / g) + 1);
  const rows = BigInt(Math.floor(H / g) + 1);
  if ((a / g + b / g) % 2 === 1) return columns * rows;
  return (columns * rows + 1n) / 2n;
}

const out = [];
for (let q = 0; q < data[0]; q++) {
  const [a, b, W, H] = data.slice(1 + 4 * q, 5 + 4 * q);
  out.push(String(countTiles(a, b, W, H)));
}
console.log(out.join("\n"));
