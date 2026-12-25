const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// each case is [b, c, d]: b and c in minutes after midnight. Return one answer per case.
function passLeft(cases) {
  return cases.map(([b, c, d]) => {
    const used = (c - b + 1440) % 1440;
    return used <= d ? d - used : -1;
  });
}

const minutes = (s) => Number(s.slice(0, 2)) * 60 + Number(s.slice(3));
const cases = [];
for (let i = 0; i < Number(data[0]); i++) {
  cases.push([minutes(data[1 + 3 * i]), minutes(data[2 + 3 * i]), Number(data[3 + 3 * i])]);
}
console.log(passLeft(cases).join("\n"));
