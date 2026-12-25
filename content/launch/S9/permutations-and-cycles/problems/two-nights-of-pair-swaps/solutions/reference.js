const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the home of the parcel on shelf i, 1-indexed. Return the plans modulo 1000000007.
function countPlans(n, p) {
  const MOD = 1000000007n;
  const seen = new Uint8Array(n + 1);
  const copies = new Int32Array(n + 1);
  for (let start = 1; start <= n; start++) {
    if (seen[start]) continue;
    let length = 0;
    for (let at = start; !seen[at]; at = p[at]) {
      seen[at] = 1;
      length++;
    }
    copies[length]++;
  }
  let answer = 1n;
  for (let length = 1; length <= n; length++) {
    if (!copies[length]) continue;
    let before = 0n;
    let now = 1n;
    for (let c = 1; c <= copies[length]; c++) {
      const nextValue = ((now + BigInt(c - 1) * before) * BigInt(length)) % MOD;
      before = now;
      now = nextValue;
    }
    answer = (answer * now) % MOD;
  }
  return answer.toString();
}

const n = data[0];
console.log(countPlans(n, [0, ...data.slice(1, n + 1)]));
