const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// visits[i] = [l, r]. Return the minutes with exactly one courier inside.
function watchMinutes(visits) {
  const enter = Int32Array.from(visits, (v) => v[0]).sort();
  const leave = Int32Array.from(visits, (v) => v[1]).sort();
  const n = visits.length;
  let total = 0, inside = 0, last = 0;
  for (let i = 0, j = 0; j < n; ) {
    const isEnter = i < n && enter[i] < leave[j];
    const minute = isEnter ? enter[i++] : leave[j++];
    if (inside === 1) total += minute - last;
    inside += isEnter ? 1 : -1;
    last = minute;
  }
  return total;
}

const visits = [];
for (let i = 1; i < data.length; i += 2) visits.push([data[i], data[i + 1]]);
console.log(watchMinutes(visits));
