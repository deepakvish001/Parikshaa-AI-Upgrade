const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countPairs(n, village, lang) {
  const sameVillage = new Map(), sameLang = new Map(), sameBoth = new Map();
  let total = 0;
  for (let i = 0; i < n; i++) {
    const key = village[i] + " " + lang[i];
    const a = sameVillage.get(village[i]) || 0;
    const b = sameLang.get(lang[i]) || 0;
    const c = sameBoth.get(key) || 0;
    total += i - a - b + c;
    sameVillage.set(village[i], a + 1);
    sameLang.set(lang[i], b + 1);
    sameBoth.set(key, c + 1);
  }
  return total;
}

const n = data[0];
console.log(String(countPairs(n, data.slice(1, n + 1), data.slice(n + 1))));
