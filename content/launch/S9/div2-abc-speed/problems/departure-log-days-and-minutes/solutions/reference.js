const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// times[i] is "HH:MM". Return [days, minutes].
function logSpan(times) {
  const toMinutes = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  let days = 1;
  let passed = 0;
  let before = toMinutes(times[0]);
  for (let i = 1; i < times.length; i++) {
    const now = toMinutes(times[i]);
    if (now <= before) {
      days++;
      passed += 1440;
    }
    passed += now - before;
    before = now;
  }
  return [days, passed];
}

console.log(logSpan(data.slice(1)).join(" "));
