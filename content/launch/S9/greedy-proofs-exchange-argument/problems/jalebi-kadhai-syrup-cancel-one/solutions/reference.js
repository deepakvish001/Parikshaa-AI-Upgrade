const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestCancel(fry, soak) {
  const n = fry.length;
  const group = (i) => (fry[i] <= soak[i] ? 0 : 1);
  const key = (i) => (fry[i] <= soak[i] ? fry[i] : -soak[i]);
  const order = fry.map((_, i) => i).sort((a, b) => group(a) - group(b) || key(a) - key(b));
  let rest = soak.reduce((a, b) => a + b, 0);
  let fried = 0;
  const value = new Array(n), after = new Array(n + 1).fill(0);
  for (let k = 0; k < n; k++) {
    fried += fry[order[k]];
    value[k] = fried + rest;
    rest -= soak[order[k]];
  }
  for (let k = n - 1; k >= 0; k--) after[k] = Math.max(after[k + 1], value[k]);
  let before = 0, best = Infinity, which = 0;
  for (let k = 0; k < n; k++) {
    const i = order[k];
    let finish = 0;
    if (k > 0) finish = before - soak[i];
    if (k < n - 1) finish = Math.max(finish, after[k + 1] - fry[i]);
    if (finish < best || (finish === best && i + 1 < which)) {
      best = finish;
      which = i + 1;
    }
    before = Math.max(before, value[k]);
  }
  return [best, which];
}

const fry = [], soak = [];
for (let i = 0; i < data[0]; i++) {
  fry.push(data[1 + 2 * i]);
  soak.push(data[2 + 2 * i]);
}
console.log(bestCancel(fry, soak).join(" "));
