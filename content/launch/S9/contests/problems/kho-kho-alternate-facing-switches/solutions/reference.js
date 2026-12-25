const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function minSwitches(facing, k) {
  let best = -1;
  for (let first = 0; first < 2; first++) {
    const balance = new Int32Array(k);
    let total = 0;
    for (let i = 0; i < facing.length; i++) {
      const have = facing[i] === "R" ? 1 : 0;
      const want = (i + first) % 2;
      balance[i % k] += have - want;
      total += Math.abs(balance[i % k]);
    }
    if (balance.every((b) => b === 0) && (best < 0 || total < best)) best = total;
  }
  return best;
}

console.log(minSwitches(data[2], Number(data[1])));
