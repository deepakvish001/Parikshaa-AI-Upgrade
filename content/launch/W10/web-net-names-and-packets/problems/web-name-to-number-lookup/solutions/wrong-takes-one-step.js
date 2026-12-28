function answerNames(records, names) {
    const plain = (name) => name.toLowerCase().replace(/\.$/, "");
    const other = new Map();
    const addresses = new Map();
    for (const [type, name, value] of records) {
        const key = plain(name);
        if (type === "CNAME") other.set(key, plain(value));
        else if (addresses.has(key)) addresses.get(key).push(value);
        else addresses.set(key, [value]);
    }
    return names.map((asked) => {
        let at = plain(asked);
        const passed = new Set();
        if (other.has(at)) {
            if (other.get(at) === at || other.get(other.get(at)) === at) return "loop";
            passed.add(at);
            at = other.get(at);
        }
        return addresses.has(at) ? addresses.get(at).join(" ") : "not found";
    });
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const [r, q] = rows[0].split(" ").map(Number);
const records = rows.slice(1, 1 + r).map((row) => row.split(" "));
const names = rows.slice(1 + r, 1 + r + q);
console.log(answerNames(records, names).join("\n"));
