const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// chart is made of "." (free) and "X". Return [count of choices, smallest first berth or -1].
function familySpots(chart, c, k) {
  let run = 0;
  let total = 0;
  let first = -1;
  for (let i = 0; i < chart.length; i++) {
    if (i % c === 0) run = 0;
    run = chart[i] === "." ? run + 1 : 0;
    if (run >= k) {
      total++;
      if (first === -1) first = i - k + 2;
    }
  }
  return [total, first];
}

console.log(familySpots(data[3], Number(data[1]), Number(data[2])).join(" "));
