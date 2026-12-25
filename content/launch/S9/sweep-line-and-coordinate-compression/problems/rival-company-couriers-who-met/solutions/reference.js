const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// visits[i] = [l, r, company]. Return the number of rival pairs that meet.
function rivalPairs(visits) {
  const events = [];
  for (const [l, r, company] of visits) events.push([l, 1, company], [r, -1, company]);
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const same = new Int32Array(visits.length + 1);
  let pairs = 0, inside = 0;
  for (const [, change, company] of events) {
    if (change === 1) pairs += inside - same[company];
    inside += change;
    same[company] += change;
  }
  return pairs;
}

const visits = [];
for (let i = 1; i < data.length; i += 3) visits.push([data[i], data[i + 1], data[i + 2]]);
console.log(rivalPairs(visits));
