const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Every code has k characters. Return the number of pairs one slip apart.
function slipPairs(n, k, codes) {
    const same = new Map(), hidden = new Map();
    let total = 0;
    for (const code of codes) {
        const equal = same.get(code) || 0;
        for (let p = 0; p < k; p++) {
            const key = code.slice(0, p) + "*" + code.slice(p + 1);
            const seen = hidden.get(key) || 0;
            total += seen - equal;
            hidden.set(key, seen + 1);
        }
        for (let p = 0; p + 1 < k; p++) {
            if (code[p] === code[p + 1]) continue;
            const other = code.slice(0, p) + code[p + 1] + code[p] + code.slice(p + 2);
            total += same.get(other) || 0;
        }
        same.set(code, equal + 1);
    }
    return total;
}

console.log(String(slipPairs(Number(data[0]), Number(data[1]), data.slice(2))));
