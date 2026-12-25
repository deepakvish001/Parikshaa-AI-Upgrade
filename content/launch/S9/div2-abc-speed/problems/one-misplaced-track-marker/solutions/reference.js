const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

// Return the largest G that fits at least n - 1 posts.
function largestGap(x) {
  const a = Int32Array.from(x).sort();
  const n = a.length;
  const left = new Int32Array(n), right = new Int32Array(n);
  for (let i = 1; i < n; i++) left[i] = common(left[i - 1], a[i] - a[i - 1]);
  for (let i = n - 2; i >= 0; i--) right[i] = common(right[i + 1], a[i + 1] - a[i]);
  let best = 0;
  for (let i = 0; i < n; i++) {
    let g;
    if (i === 0) g = right[1];
    else if (i === n - 1) g = left[n - 2];
    else g = common(common(left[i - 1], right[i + 1]), a[i + 1] - a[i - 1]);
    best = Math.max(best, g);
  }
  return best;
}

console.log(largestGap(data.slice(1)));
