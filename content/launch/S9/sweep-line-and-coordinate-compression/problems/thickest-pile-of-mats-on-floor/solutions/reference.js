const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// mats[i] = [x1, y1, x2, y2]. Return [thickness, area]; the area is a BigInt.
function thickest(mats) {
  const unique = (list) => [...new Set(list)].sort((a, b) => a - b);
  const xs = unique(mats.flatMap((m) => [m[0], m[2]]));
  const ys = unique(mats.flatMap((m) => [m[1], m[3]]));
  const xi = new Map(xs.map((v, i) => [v, i]));
  const yi = new Map(ys.map((v, i) => [v, i]));
  const w = xs.length, h = ys.length;
  const diff = new Int32Array(w * h);
  for (const [x1, y1, x2, y2] of mats) {
    const a = xi.get(x1), b = xi.get(x2), c = yi.get(y1), d = yi.get(y2);
    diff[c * w + a]++;
    diff[c * w + b]--;
    diff[d * w + a]--;
    diff[d * w + b]++;
  }
  const row = new Int32Array(w);
  let best = 0, area = 0n;
  for (let j = 0; j + 1 < h; j++) {
    let run = 0;
    for (let i = 0; i < w; i++) row[i] += run += diff[j * w + i];
    for (let i = 0; i + 1 < w; i++) {
      if (row[i] < best) continue;
      const size = BigInt(xs[i + 1] - xs[i]) * BigInt(ys[j + 1] - ys[j]);
      if (row[i] > best) {
        best = row[i];
        area = size;
      } else {
        area += size;
      }
    }
  }
  return [best, area];
}

const mats = [];
for (let i = 1; i < data.length; i += 4) mats.push(data.slice(i, i + 4));
console.log(thickest(mats).join(" "));
