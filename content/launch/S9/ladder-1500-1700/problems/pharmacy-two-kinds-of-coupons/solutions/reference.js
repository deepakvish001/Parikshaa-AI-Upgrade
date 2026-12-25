const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestBill(p, k, m, f) {
  const order = [...p].sort((a, b) => b - a);
  const top = order.slice(0, k + m);
  let total = 0;
  for (const x of p) total += x;
  let saved = 0;
  const change = [];
  for (const x of top) {
    saved += Math.min(x, f);
    change.push(Math.floor(x / 2) - Math.min(x, f));
  }
  change.sort((a, b) => b - a);
  const least = Math.max(0, top.length - k);
  const most = Math.min(m, top.length);
  for (let i = 0; i < most; i++) if (i < least || change[i] > 0) saved += change[i];
  return total - saved;
}

const [n, k, m, f] = data;
console.log(String(smallestBill(data.slice(4, 4 + n), k, m, f)));
