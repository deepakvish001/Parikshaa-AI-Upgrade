function readLog(known, log) {
  const knows = new Set(known);
  const acts = [];
  const counts = [0, 0, 0, 0, 0];
  for (const code of log) {
    const first = Math.floor(code / 100);
    acts.push(knows.has(code) || !knows.has(first * 100) ? code : first * 100);
    counts[first - 1]++;
  }
  return [acts, counts];
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const numbers = (row) => (row.trim() === "" ? [] : row.trim().split(" ").map(Number));
const [acts, counts] = readLog(numbers(rows[1]), numbers(rows[3]));
console.log(acts.join("\n") + "\n" + counts.join(" "));
