function originOf(address) {
    return address.slice(0, address.indexOf("/", address.indexOf("://") + 3));
}

const REDIRECTS = [301, 302, 303, 307, 308];

function followAll(table, requests) {
    const answers = new Map();
    for (const [address, status, location] of table) answers.set(address, [status, location]);
    return requests.map(([method, address, hasBody, hasPass]) => {
        let followed = 0;
        while (true) {
            const [status, location] = answers.get(address) ?? [200, null];
            if (!REDIRECTS.includes(status) || location === null) return [status, method, address, hasBody, hasPass];
            if (followed === 20) return null;
            followed++;
            const change = status === 303 ? method !== "GET" && method !== "HEAD" : status <= 302 && method === "POST";
            if (change) {
                method = "GET";
                hasBody = false;
            }
            const old = originOf(address);
            address = location[0] === "/" ? old + location : location;
            if (originOf(address).split("://")[1] !== old.split("://")[1]) hasPass = false;
        }
    });
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const [m, q] = rows[0].split(" ").map(Number);
    const table = rows.slice(1, m + 1).map((row) => {
        const [address, status, location] = row.split(" ");
        return [address, Number(status), location === "-" ? null : location];
    });
    const requests = rows.slice(m + 1, m + 1 + q).map((row) => {
        const [method, address, body, pass] = row.split(" ");
        return [method, address, body === "yes", pass === "yes"];
    });
    const word = (x) => (x ? "yes" : "no");
    const lines = followAll(table, requests).map((r) => (r === null ? "too many" : `${r[0]} ${r[1]} ${r[2]} ${word(r[3])} ${word(r[4])}`));
    console.log(lines.join("\n"));
}

main();
