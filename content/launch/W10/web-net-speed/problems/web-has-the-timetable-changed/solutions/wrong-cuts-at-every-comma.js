function readTags(text) {
    return text.split(",").map((x) => x.trim()).map((x) => ({ weak: x.startsWith("W/"), name: x.replace(/^W\//, "") }));
}

function answer(request, table) {
    const { method, ifMatch, ifNoneMatch, since } = request;
    const reads = method === "GET" || method === "HEAD";
    const mine = readTags(table.tag)[0];
    if (ifMatch !== null && ifMatch !== "*") {
        if (!readTags(ifMatch).some((x) => !x.weak && !mine.weak && x.name === mine.name)) return [412, 0];
    }
    if (ifNoneMatch !== null) {
        if (ifNoneMatch === "*" || readTags(ifNoneMatch).some((x) => x.name === mine.name)) {
            return [reads ? 304 : 412, 0];
        }
    } else if (since !== null && reads && table.changed <= since) {
        return [304, 0];
    }
    if (!reads) return [204, 0];
    return [200, method === "GET" ? table.size : 0];
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const out = [];
    let at = 1;
    for (let i = 0; i < Number(rows[0]); i++) {
        const [tag, changed, size, q] = rows[at++].split(" ");
        for (let j = 0; j < Number(q); j++) {
            const [method, k] = rows[at++].split(" ");
            const request = { method, ifMatch: null, ifNoneMatch: null, since: null };
            for (let h = 0; h < Number(k); h++) {
                const row = rows[at++];
                const cut = row.indexOf(": ");
                const name = row.slice(0, cut);
                const value = row.slice(cut + 2);
                if (name === "If-Match") request.ifMatch = value;
                if (name === "If-None-Match") request.ifNoneMatch = value;
                if (name === "If-Modified-Since") request.since = Number(value);
            }
            out.push(answer(request, { tag, changed: Number(changed), size: Number(size) }).join(" "));
        }
    }
    console.log(out.join("\n"));
}

main();
