const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Coach i covers [s + (i - 1) * (L + g), that + L]. Return [coach, distance].
function nearestCoach(n, L, g, s, x) {
  if (x <= s) return [1, s - x];
  const block = L + g;
  const full = Math.floor((x - s) / block);
  if (full >= n - 1) return [n, Math.max(0, x - (s + (n - 1) * block + L))];
  const offset = (x - s) % block;
  if (offset <= L) return [full + 1, 0];
  if (offset - L <= block - offset) return [full + 1, offset - L];
  return [full + 2, block - offset];
}

const [n, L, g, s, x] = data;
console.log(nearestCoach(n, L, g, s, x).join(" "));
