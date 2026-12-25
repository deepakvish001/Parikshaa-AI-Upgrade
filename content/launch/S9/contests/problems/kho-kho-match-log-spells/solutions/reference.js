const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestSpells(a, K) {
  const MOD = 1000000007;
  const size = 30 * (a.length + 1) + 2;
  const child = [new Int32Array(size), new Int32Array(size)];
  const top = new Int32Array(size).fill(-1);
  const many = new Int32Array(size);
  let used = 2;
  const add = (value, count, ways) => {
    let node = 1;
    for (let bit = 29; bit >= 0; bit--) {
      const side = child[(value >> bit) & 1];
      if (!side[node]) side[node] = used++;
      node = side[node];
      if (count > top[node]) {
        top[node] = count;
        many[node] = ways;
      } else if (count === top[node]) {
        many[node] = (many[node] + ways) % MOD;
      }
    }
  };
  add(0, 0, 1);
  let prefix = 0, count = 0, ways = 0, best = -1, total = 0;
  const take = (n) => {
    if (top[n] > best) {
      best = top[n];
      total = many[n];
    } else if (top[n] === best) {
      total += many[n];
    }
  };
  for (const x of a) {
    prefix ^= x;
    best = -1;
    total = 0;
    let node = 1;
    for (let bit = 29; bit >= 0 && node; bit--) {
      const p = (prefix >> bit) & 1;
      if ((K >> bit) & 1) {
        node = child[p ^ 1][node];
      } else {
        const whole = child[p ^ 1][node];
        if (whole) take(whole);
        node = child[p][node];
      }
    }
    if (node) take(node);
    if (best >= 0) {
      count = best + 1;
      ways = total % MOD;
      add(prefix, count, ways);
    } else {
      count = 0;
      ways = 0;
    }
  }
  return [count, ways];
}

console.log(bestSpells(data.slice(2), data[1]).join(" "));
