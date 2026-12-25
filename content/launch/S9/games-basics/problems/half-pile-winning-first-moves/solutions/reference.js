const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a holds BigInt values. Return the number of winning first moves.
function countWinningTakes(a) {
  let total = 0n;
  const numbers = a.map((x) => {
    let y = x + 1n;
    while ((y & 1n) === 0n) y >>= 1n;
    const g = y >> 1n;
    total ^= g;
    return g;
  });
  if (total === 0n) return 0;
  let result = 0;
  for (let i = 0; i < a.length; i++)
    if (2n * (numbers[i] ^ total) + 1n <= a[i]) result++;
  return result;
}

console.log(countWinningTakes(data.slice(1, 1 + Number(data[0])).map(BigInt)));
