const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// p[i] (0-based) is where the athlete on spot i runs. Return the number of whistles as a BigInt, or -1n.
function earliestWhistle(n, p, s, t) {
  const seen = new Array(n).fill(false);
  let k = 0n;
  let step = 1n;
  for (let start = 0; start < n; start++) {
    if (seen[start]) continue;
    const loop = [];
    for (let i = start; !seen[i]; i = p[i]) {
      seen[i] = true;
      loop.push(i);
    }
    const size = loop.length;
    const word = loop.map((j) => s[j]);
    const fail = new Int32Array(size);
    for (let j = 1, m = 0; j < size; j++) {
      while (m > 0 && word[j] !== word[m]) m = fail[m - 1];
      if (word[j] === word[m]) m++;
      fail[j] = m;
    }
    let period = size - fail[size - 1];
    if (size % period !== 0) period = size;
    let first = -1;
    for (let j = 0, m = 0; j < 2 * size - 1; j++) {
      const letter = t[loop[j % size]];
      while (m > 0 && letter !== word[m]) m = fail[m - 1];
      if (letter === word[m]) m++;
      if (m === size) {
        first = j - size + 1;
        break;
      }
    }
    if (first < 0) return -1n;
    first %= period;
    const have = Number(k % BigInt(period));
    const move = Number(step % BigInt(period));
    let x = 0;
    while (x < period && (have + x * move) % period !== first) x++;
    if (x === period) return -1n;
    k += BigInt(x) * step;
    let a = move;
    let b = period;
    while (a !== 0) [a, b] = [b % a, a];
    step *= BigInt(period / b);
  }
  return k;
}

const n = Number(data[0]);
const p = data.slice(1, n + 1).map((x) => Number(x) - 1);
console.log(earliestWhistle(n, p, data[n + 1], data[n + 2]).toString());
