const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function findRoot(parent, v) {
  while (parent[v] !== v) v = parent[v] = parent[parent[v]];
  return v;
}

// Parcel j goes to courier a[j] or b[j] (0-based arrays). Return the most bonuses.
function happyCouriers(n, m, a, b) {
  const parent = new Int32Array(n + 1);
  for (let v = 0; v <= n; v++) parent[v] = v;
  for (let j = 0; j < m; j++) {
    const x = findRoot(parent, a[j]), y = findRoot(parent, b[j]);
    parent[x] = y;
  }
  const odd = new Int32Array(n + 1);
  for (let j = 0; j < m; j++) odd[findRoot(parent, a[j])] ^= 1;
  let happy = n;
  for (let v = 1; v <= n; v++) happy -= odd[v];
  return happy;
}

function main() {
  const n = data[0], m = data[1];
  const a = new Int32Array(m), b = new Int32Array(m);
  for (let j = 0; j < m; j++) {
    a[j] = data[2 + 2 * j];
    b[j] = data[3 + 2 * j];
  }
  console.log(String(happyCouriers(n, m, a, b)));
}
main();
