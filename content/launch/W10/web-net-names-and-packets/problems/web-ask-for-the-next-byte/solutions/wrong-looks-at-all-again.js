function askNext(first, segments) {
    const all = [];
    const slow = [];
    for (const [start, length] of segments) {
        all.push([start, start + length]);
        all.sort((x, y) => x[0] - y[0]);
        let wanted = first;
        let far = first;
        let have = 0;
        for (const [a, b] of all) {
            if (a <= wanted) wanted = Math.max(wanted, b);
            const fresh = Math.max(a, far);
            if (b > fresh) {
                have += b - fresh;
                far = b;
            }
        }
        slow.push([wanted, have - (wanted - first)]);
    }
    if (slow.length > 0) return slow;
    const from = [];
    const to = [];
    const answers = [];
    let next = first;
    let waiting = 0;
    for (const [start, length] of segments) {
        let a = Math.max(start, next);
        let b = start + length;
        if (a < b) {
            let low = 0;
            let high = from.length;
            while (low < high) {
                const mid = (low + high) >> 1;
                if (to[mid] < a) low = mid + 1;
                else high = mid;
            }
            let end = low;
            while (end < from.length && from[end] <= b) {
                a = Math.min(a, from[end]);
                b = Math.max(b, to[end]);
                waiting -= to[end] - from[end];
                end++;
            }
            if (a === next) {
                next = b;
                from.splice(low, end - low);
                to.splice(low, end - low);
            } else {
                waiting += b - a;
                from.splice(low, end - low, a);
                to.splice(low, end - low, b);
            }
        }
        answers.push([next, waiting]);
    }
    return answers;
}

function main() {
    const rows = require("fs").readFileSync(0, "utf8").split("\n");
    const [n, first] = rows[0].split(" ").map(Number);
    const segments = [];
    for (let i = 1; i <= n; i++) segments.push(rows[i].split(" ").map(Number));
    console.log(askNext(first, segments).map((pair) => pair.join(" ")).join("\n"));
}

main();
