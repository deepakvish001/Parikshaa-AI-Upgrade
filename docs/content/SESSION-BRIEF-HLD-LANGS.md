# Brief: HLD coding problems in Java, C++ and JavaScript too

Owner (30 Dec 2026): all 140 coding problems of HLD Problems in Java, C++ and JavaScript beside Python. The problem stays what it is: statement, tests, Python programs and checker do not change. You add three programs and a short note. Tool: `scripts/content-langs.mjs`.

**Read first, whole:** the two examples in [examples/hld-langs](examples/hld-langs): `hld-breaker-for-sms-gateway` (a class and command lines) and `hld-cache-or-replicas` (a simulator, JSON lines, exact fractions). Copy their shape and style.

## For each problem

`node scripts/content-langs.mjs show <slug>` gives the statement, the Python starter and reference, and sample 1. Write into `/tmp/ck2/<slug>/`:

- **`Main.java`** (Java 17), **`main.cpp`** (C++17), **`main.js`** (Node). Whole programs that read the same input and print the same output as Python. Natural in each language, not Python letter by letter: `private final`, enums, `Map`, `Deque`, `PriorityQueue`; `struct`, references, `optional`, `map`; classes, `Map`, destructuring. Keep them about as long as the Python.
- `//> stub ~ stub` on one line opens the learner's part and `//<` closes it (` ~ ` is a new line): the methods' heads, returning 0, false, "", null or an empty list, with `// TODO` once. The starter must compile in Java and C++ and run in all three, and fail. **A simulator's starter returns the same design as the Python starter.** Given types (`Need`, `Design`, a node the driver plays) stand above the part, the program under `// ---- The program around your class. ----`. C++: what the learner's part uses must be declared above it.
- No `#include`, no usual Java imports: they are added. `//@ json` (Java, C++) puts in a small JSON reader, `//@ frac` (all three) an exact fraction: read them in `docs/content/tools/hld_json.*`, `hld_frac.*`.
- **`note.en.md`** and **`note.hg.md`**: 1 to 4 bullets, put at the end of the statement under "In Java, C++ and JavaScript". Say only what the statement, written for Python, leaves open there: what stands for `None`, for a tuple, a list of pairs, a dict or a set; the names that are written differently; where a given function lives (`Simulator.report`). English and Hinglish say the same, with the same `code` words and digits.

**Names.** Methods and functions of more than one word are camelCase in Java, C++ and JavaScript (`book_pickup` is `bookPickup`), and the note says so once ("`book_pickup` is `bookPickup`"). Data that comes as JSON keeps its names in every language (`need.server_rps`). JavaScript's designs and records have the statement's names.

**Where languages differ from Python, and tests will find it:**
- Numbers: `long` / `long long` wherever a product may pass 2^31; look at the limits. JavaScript: exact up to 2^53 only, `BigInt` where a value or a product passes it, `Math.floor` for whole division. `/` and `%` of negatives round towards 0, not down. Ceiling division: write it out.
- Order: Python's dict keeps the order of adding: `LinkedHashMap`, `Map` (a JavaScript object does **not** for keys that look like numbers), in C++ a `vector` beside the `unordered_map`. Python sorts tuples and words by code point and keeps equal ones in place: `list.sort` (stable), C++ `stable_sort`, JavaScript `sort` with a comparator for numbers.
- `heapq` takes the smallest; Java's `PriorityQueue` too, C++'s `priority_queue` the largest. JavaScript has none: a small heap, or a sorted list when the sizes allow.
- Output: build one string and print once. JSON in the output is written exactly as Python's `json.dumps` writes it (a space after `:` and `,`).

## Check

1. `node scripts/content-langs.mjs build /tmp/ck2/<slug> ...` puts it into the item (version 2).
2. `node scripts/content-queue.mjs check content/launch/<H>/<chapter>` (timeout 600000 ms; never the validator itself). Every reference must pass every test, every starter must compile and fail.
3. **Simulators: `node scripts/content-langs.mjs agree <slug> ...`**: the judge looks only at the design, so a wrong simulator in Java would pass. It must say "the same in all languages". Then change your starters' design by hand to two or three others, a wild one too, and compare what the four programs say on sample 1 and a generated test.
4. Read each starter once as a learner of that language: everything needed is in sight, nothing gives the answer away.

Work in `/tmp/ck2` and your own scratch folder. No git, no change to scripts, docs, tests or the Python files, no other agents, no question back. If you find a real fault in a problem itself, do not mend it: name it in your reply. Reply in at most 6 lines: slugs that PASS (and agree), faults found, what you trust least.
