const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countPairs(school, village) {
  const bySchool = new Int32Array(1001);
  const byVillage = new Int32Array(1001);
  const byBoth = new Int32Array(1001 * 1001);
  let total = 0;
  for (let i = 0; i < school.length; i++) {
    const s = school[i], v = village[i];
    const key = s * 1001 + v;
    total += i - bySchool[s] - byVillage[v] + byBoth[key];
    bySchool[s]++;
    byVillage[v]++;
    byBoth[key]++;
  }
  return total;
}

const school = [];
const village = [];
for (let i = 0; i < data[0]; i++) {
  school.push(data[1 + 2 * i]);
  village.push(data[2 + 2 * i]);
}
console.log(countPairs(school, village));
