const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function findRoot(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

// each vendor is [u, v, f]. Return the largest total fee.
function bestFees(n, vendors) {
  vendors.sort((x, y) => y[2] - x[2]);
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const cycle = new Array(n + 1).fill(false);
  let total = 0;
  for (const [u, v, f] of vendors) {
    const a = findRoot(parent, u), b = findRoot(parent, v);
    if (a === b) {
      if (!cycle[a]) {
        cycle[a] = true;
        total += f;
      }
    } else if (!(cycle[a] && cycle[b])) {
      parent[a] = b;
      cycle[b] = cycle[a] || cycle[b];
      total += f;
    }
  }
  return total;
}

const n = data[0], m = data[1];
const vendors = [];
for (let j = 0; j < m; j++) vendors.push(data.slice(2 + 3 * j, 5 + 3 * j));
console.log(bestFees(n, vendors));
