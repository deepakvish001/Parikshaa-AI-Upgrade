const [n, k, s] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return n targets, or an empty array when there is no sheet.
function buildSheet(n, k, s) {
  if (k === 1) return n === 1 && s === 1 ? [1] : [];
  const low = n + Math.floor(n / 2);
  const total = n * (k + 1);
  if (s < low || s > total - low) return [];
  const mirrored = 2 * s > total;
  if (mirrored) s = total - s;
  const sheet = Array.from({ length: n }, (_, i) => 1 + (i % 2));
  let extra = s - low;
  for (let start = 1; start >= 0; start--)
    for (let i = start; i < n; i += 2) {
      const add = Math.min(extra, k - 2);
      sheet[i] += add;
      extra -= add;
    }
  return mirrored ? sheet.map((x) => k + 1 - x) : sheet;
}

const sheet = buildSheet(n, k, s);
console.log(sheet.length ? sheet.join(" ") : "-1");
