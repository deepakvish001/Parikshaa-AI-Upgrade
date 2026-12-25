const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Booking i runs from l[i] up to r[i]. Return [beds, bookings that help].
function savingBookings(n, l, r) {
  const events = new Float64Array(2 * n);
  for (let i = 0; i < n; i++) {
    events[2 * i] = 2 * l[i] + 1;
    events[2 * i + 1] = 2 * r[i];
  }
  events.sort();
  let cur = 0, peak = 0, first = 0, last = 0;
  for (const e of events) {
    const time = Math.floor(e / 2);
    const change = e % 2 === 1 ? 1 : -1;
    cur += change;
    if (cur > peak) {
      peak = cur;
      first = time;
    } else if (change < 0 && cur === peak - 1) {
      last = time;
    }
  }
  let helpful = 0;
  for (let i = 0; i < n; i++) if (l[i] <= first && r[i] >= last) helpful++;
  return [peak, helpful];
}

const n = data[0];
const l = [], r = [];
for (let i = 0; i < n; i++) {
  l.push(data[2 * i + 1]);
  r.push(data[2 * i + 2]);
}
console.log(savingBookings(n, l, r).join(" "));
