const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the leftmost winning start slot (from 1), or -1.
function firstCrate(shelf, k) {
  const gaps = [];
  let begin = 0, longest = 0;
  for (let i = 0; i <= shelf.length; i++) {
    if (i === shelf.length || shelf[i] === "#") {
      if (i > begin) {
        gaps.push([begin, i - begin]);
        longest = Math.max(longest, i - begin);
      }
      begin = i + 1;
    }
  }
  const g = new Int32Array(longest + 1);
  const seen = new Int32Array(4 * shelf.length + 4);
  for (let length = k; length <= longest; length++) {
    const rest = length - k;
    for (let p = 0; p <= rest >> 1; p++) seen[g[p] ^ g[rest - p]] = length;
    let value = 0;
    while (seen[value] === length) value++;
    g[length] = value;
  }
  let total = 0;
  for (const [, length] of gaps) total ^= g[length];
  for (const [start, length] of gaps)
    for (let p = 0; p + k <= length; p++)
      if ((total ^ g[length] ^ g[p] ^ g[length - k - p]) === 0) return start + p + 1;
  return -1;
}

console.log(firstCrate(data[2], Number(data[1])));
