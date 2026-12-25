const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest minutes to check all passengers except at most one.
function fastestCheck(s, coach) {
  if (coach.length === 1) return 0;
  let low1 = Infinity;
  let low2 = Infinity;
  let high1 = -Infinity;
  let high2 = -Infinity;
  for (const x of coach) {
    if (x < low1) {
      low2 = low1;
      low1 = x;
    } else if (x < low2) {
      low2 = x;
    }
    if (x > high1) {
      high2 = high1;
      high1 = x;
    } else if (x > high2) {
      high2 = x;
    }
  }
  const walk = (left, right) => right - left + Math.min(Math.abs(s - left), Math.abs(s - right));
  return Math.min(walk(low2, high1), walk(low1, high2));
}

console.log(fastestCheck(data[1], data.slice(2)));
