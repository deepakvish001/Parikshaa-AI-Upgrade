const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [g, sizes], or null when no split exists.
function splitTokens(S, k, M) {
  let best = 0;
  for (let d = 1; d * d <= S; d++) {
    if (S % d !== 0) continue;
    for (const g of [d, S / d]) {
      if (g > best && k <= S / g && S / g <= k * Math.floor(M / g)) best = g;
    }
  }
  if (best === 0) return null;
  const packs = S / best, base = Math.floor(packs / k), extra = packs % k;
  const sizes = [];
  for (let i = 0; i < k; i++) sizes.push((base + (i < extra ? 1 : 0)) * best);
  return [best, sizes];
}

const answer = splitTokens(data[0], data[1], data[2]);
if (answer === null) console.log("-1");
else console.log(answer[0] + "\n" + answer[1].join(" "));
