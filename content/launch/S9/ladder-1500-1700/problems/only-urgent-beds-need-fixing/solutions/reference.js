const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minSwaps(n, to, urgent) {
  const hot = new Uint8Array(n + 1);
  for (const bed of urgent) hot[bed] = 1;
  const seen = new Uint8Array(n + 1);
  let total = 0;
  for (let start = 1; start <= n; start++) {
    if (seen[start]) continue;
    let bed = start, length = 0, c = 0;
    while (!seen[bed]) {
      seen[bed] = 1;
      length++;
      c += hot[bed];
      bed = to[bed - 1];
    }
    total += Math.min(c, length - 1);
  }
  return total;
}

const n = data[0], k = data[1];
console.log(minSwaps(n, data.slice(2, 2 + n), data.slice(2 + n, 2 + n + k)));
