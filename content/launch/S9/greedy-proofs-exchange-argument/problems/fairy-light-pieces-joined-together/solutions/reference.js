const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pieces are ready at a[i]; a join takes 2..k pieces and d minutes
function earliestMinute(k, d, a) {
  // new pieces finish in non-decreasing order, so a second queue replaces the heap
  const first = Float64Array.from(a).sort();
  const made = [];
  let at = 0, head = 0, left = a.length;
  const rest = (a.length - 1) % (k - 1);
  let take = rest ? rest + 1 : k;
  while (left > 1) {
    let last = 0;
    for (let i = 0; i < take; i++) {
      if (at < first.length && (head === made.length || first[at] <= made[head])) last = first[at++];
      else last = made[head++];
    }
    made.push(last + d);
    left -= take - 1;
    take = k;
  }
  return made.length ? made[made.length - 1] : first[0];
}

console.log(earliestMinute(data[1], data[2], data.slice(3)));
