const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is given for i = 1..n (0 = smudged). Return 1 or 0 for each m.
function canFinish(n, p, ms) {
  const used = new Uint8Array(n + 1);
  const done = new Uint8Array(n + 1);
  let holes = 0;
  for (let i = 1; i <= n; i++) {
    used[p[i]] = 1;
    if (p[i] === 0) holes++;
  }
  for (let head = 1; head <= n; head++) {
    if (used[head]) continue;
    for (let at = head; at !== 0; at = p[at]) done[at] = 1;
  }
  let closed = 0;
  for (let start = 1; start <= n; start++) {
    if (done[start]) continue;
    for (let at = start; !done[at]; at = p[at]) done[at] = 1;
    closed++;
  }
  const least = n - closed - holes;
  return ms.map((m) => (m >= least && (holes >= 2 || (m - least) % 2 === 0) ? 1 : 0));
}

const n = data[0];
console.log(canFinish(n, [0, ...data.slice(2, n + 2)], data.slice(n + 2)).join(" "));
