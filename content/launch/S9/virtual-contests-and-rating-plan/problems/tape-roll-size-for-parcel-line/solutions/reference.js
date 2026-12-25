const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the tape for parcel i. Return [smallest total, smallest length].
function bestRoll(n, F, H, a) {
  let total = 0, longest = 0;
  for (const need of a) {
    total += need;
    longest = Math.max(longest, need);
  }
  const last = new Int32Array(total + 1);
  let done = 0;
  for (const need of a) {
    done += need;
    last[done] = done;
  }
  for (let x = 1; x <= total; x++) last[x] = Math.max(last[x], last[x - 1]);
  let best = Infinity, chosen = 0;
  for (let length = longest; length <= total; length++) {
    let rolls = 1;
    for (let at = 0; at < total - length; at = last[at + length]) rolls++;
    const cost = rolls * (length + F) + H * length;
    if (cost < best) {
      best = cost;
      chosen = length;
    }
  }
  return [best, chosen];
}

function main() {
  console.log(bestRoll(data[0], data[1], data[2], data.slice(3)).join(" "));
}
main();
