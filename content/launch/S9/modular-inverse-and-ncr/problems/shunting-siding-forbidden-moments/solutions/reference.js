const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// red is an array of pairs [i, j]
function countShunts(n, k, red) {
  const M = 1000000007;
  const mul = (x, y) => (((x * (y >>> 16)) % M) * 65536 + x * (y & 65535)) % M;
  const size = 2 * n + 1;
  const fact = new Array(size + 1).fill(1);
  const inv = new Array(size + 1).fill(1);
  for (let i = 1; i <= size; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[size];
  let e = M - 2;
  let r = 1;
  while (e > 0) {
    if (e & 1) r = mul(r, base);
    base = mul(base, base);
    e >>= 1;
  }
  inv[size] = r;
  for (let i = size; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const walks = (a, b, i, j) => {
    const di = i - a;
    const dj = j - b;
    const h = a - b;
    let path = mul(inv[di], inv[dj]);
    if (dj > h) path = (path - mul(inv[di + h + 1], inv[dj - h - 1]) + M) % M;
    return mul(fact[di + dj], path);
  };
  const points = red.slice().sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  if (points.some((p) => p[0] === n && p[1] === n)) return 0;
  points.push([n, n]);
  const ways = new Array(points.length).fill(0);
  for (let t = 0; t < points.length; t++) {
    const [i, j] = points[t];
    let first = walks(0, 0, i, j);
    for (let u = 0; u < t; u++) {
      const [a, b] = points[u];
      if (b <= j) first = (first + mul(M - ways[u], walks(a, b, i, j))) % M;
    }
    ways[t] = first;
  }
  return ways[points.length - 1];
}

const n = data[0];
const k = data[1];
const red = [];
for (let t = 0; t < k; t++) red.push([data[2 + 2 * t], data[3 + 2 * t]]);
console.log(countShunts(n, k, red));
