const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parcels[i] = [firm, l, r]. Return the length under at least k different firms.
function sharedLength(parcels, k) {
  parcels.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  parcels.push([0, 0, 0]);
  const starts = [];
  const ends = [];
  let firm = 0;
  let start = 0;
  let end = 0;
  for (const [f, l, r] of parcels) {
    if (f !== firm || l > end) {
      if (firm) {
        starts.push(start);
        ends.push(end);
      }
      firm = f;
      start = l;
      end = r;
    } else {
      end = Math.max(end, r);
    }
  }
  starts.sort((a, b) => a - b);
  ends.sort((a, b) => a - b);
  let present = 0;
  let last = 0;
  let total = 0;
  for (let a = 0, b = 0; b < ends.length; ) {
    const opens = a < starts.length && starts[a] < ends[b];
    const at = opens ? starts[a++] : ends[b++];
    if (present >= k) total += at - last;
    present += opens ? 1 : -1;
    last = at;
  }
  return total;
}

const n = data[0];
const parcels = [];
for (let i = 0; i < n; i++) parcels.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(sharedLength(parcels, data[1]));
