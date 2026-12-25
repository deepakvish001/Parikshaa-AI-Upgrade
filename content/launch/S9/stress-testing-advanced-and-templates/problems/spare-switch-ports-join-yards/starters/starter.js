const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function findRoot(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

// q[i] is the spare ports of junction i + 1, tracks is a list of [u, v]. Return the fewest groups.
function fewestGroups(n, q, tracks) {
  // TODO: your code here
  return 0;
}

// read the input, solve, print
