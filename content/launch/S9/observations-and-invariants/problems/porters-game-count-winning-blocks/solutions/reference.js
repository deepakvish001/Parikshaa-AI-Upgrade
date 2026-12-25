const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of blocks on which the first player wins.
function countWins(a) {
  const par = [0, 0];
  const seen = [[1, 0], [1, 0]];
  let wins = 0;
  for (let r = 1; r <= a.length; r++) {
    par[r % 2] ^= a[r - 1] % 2;
    const other = 1 - (r % 2);
    wins += seen[other][par[other] ^ 1];
    seen[0][par[0]]++;
    seen[1][par[1]]++;
  }
  return wins;
}

console.log(String(countWins(data.slice(1))));
