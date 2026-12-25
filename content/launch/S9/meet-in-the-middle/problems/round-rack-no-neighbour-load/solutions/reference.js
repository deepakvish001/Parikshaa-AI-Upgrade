const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// sorted sums of the valid sets of an arc; group = 2 * first taken + last taken
function arcSums(w) {
  let groups = [Float64Array.of(0), new Float64Array(0), new Float64Array(0), Float64Array.of(w[0])];
  for (let p = 1; p < w.length; p++) {
    const fresh = [];
    for (let first = 0; first < 2; first++) {
      const off = groups[2 * first];
      const on = groups[2 * first + 1];
      const skipped = new Float64Array(off.length + on.length);
      let a = 0, b = 0;
      for (let k = 0; k < skipped.length; k++) {
        if (b >= on.length || (a < off.length && off[a] <= on[b])) skipped[k] = off[a++];
        else skipped[k] = on[b++];
      }
      fresh.push(skipped, off.map((s) => s + w[p]));
    }
    groups = fresh;
  }
  return groups;
}
function bestLoad(n, w, c) {
  const half = Math.floor(n / 2);
  const left = arcSums(w.slice(0, half));
  const right = arcSums(w.slice(half));
  let best = 0;
  for (let L = 0; L < 4; L++) {
    for (let R = 0; R < 4; R++) {
      if ((L & 1 && R >> 1) || (R & 1 && L >> 1)) continue;
      const b = right[R];
      let j = b.length - 1;
      for (const s of left[L]) {
        while (j >= 0 && s + b[j] > c) j--;
        if (j < 0) break;
        if (s + b[j] > best) best = s + b[j];
      }
    }
  }
  return best;
}

const n = data[0];
console.log(bestLoad(n, data.slice(2, 2 + n), data[1]));
