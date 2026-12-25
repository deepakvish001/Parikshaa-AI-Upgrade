# Brief for a content session: a language track (C, C++, Java or Python)

Owner (25 Dec 2026): someone who has never programmed learns the **whole** language by solving problems, up to placement level, then goes
on to DSA. "All test cases covered properly." The first 200 problems of each track are reused; you write the ones about the language itself.
Plan: [LANGUAGE-TRACKS.md](LANGUAGE-TRACKS.md); chapters: `docs/content/curriculum/language-tracks.json`.

**Your chapters** are in the first message. `node scripts/content-compact.mjs card <chapter>` prints a chapter's levels and what it must cover:
every point of `cover all of` is the heart of at least one problem.

**The form** is [COMPACT-PROBLEM.md](COMPACT-PROBLEM.md) (sources in `content/incoming/compact/<C|CPP|JAVA|PYTHON>/<chapter>/<NN>-<slug>.txt`), with
these differences. Read [compact-example-language.txt](compact-example-language.txt) first: a whole C++ problem.
- **One language.** Write the reference only in the track's language (`=== c`, `=== cpp`, `=== java` or `=== py`), with the marks that make
  the starter. In C, C++ and Java tracks add `=== py`: a plain Python program **without marks** that prints the same answers, written from the
  statement, not translated line by line. It makes the expected outputs and is the second opinion. `brute` then needs no `code:`.
  In the Python track `brute` has its `code:`, written on its own.
- **No `dry` part**, no `[[visual]]`.
- **The feature must be needed.** The judge only compares output, so the starter holds the program around the learner's part: `main` reads
  the input, makes the objects or calls the functions the statement names, and prints. The learner writes the class, function, operator,
  comparator, generator, ... Let the driver notice cheating where it can: use two objects at once, copy one and change it, count objects alive
  or blocks still held, throw in the middle, use the type in a `set` or a `HashMap`, call through a base pointer. The statement gives every name and signature.
- **What runs when** (constructors, `finally`, generators, threads) is asked as a log the program prints. Only behaviour the standard fixes: no optional
  copy elision, no unspecified order of evaluation, no `HashMap` or `unordered_map` order, no addresses, no sizes that change with the machine, no clock,
  no random, no thread timing. The judge runs `gcc -std=c17 -O2`, `g++ -std=c++17 -O2`, Java 17, Python 3 with its standard library only
  (`-I -S`), one file, input on stdin.
- **Never undefined behaviour** in a reference (overflow of `int`, reading past an array, use after free, uninitialised values).
- **Simple words, slow start.** An L0 problem uses one new thing. Later problems of a chapter mix it with what came before in the track. L2 and L3 are
  what a placement test or interview asks about the language: small designs, traps, "why does this print that".
- `topics` and `patterns` are kebab-case words of the language (`smart-pointers`, `list-comprehension`); `related` names 2 to 4 slugs of your chapters or the reused
  ones; slugs start with the card's prefix. `fn` is the class's or function's name.

**Tests**: the table "Hard tests" of COMPACT-PROBLEM.md, without the TLE rule (add a TLE one where the slow way is a real mistake). By level: L0 25 tests, L1 30, L2 40, L3 50.
Cover all kinds: smallest, largest, empty (empty line, no items, zero operations), ties and repeats, negative and zero, limits of the
type, every operation of the driver in every order that matters, invalid requests when the statement allows them, and a big one near the size limit.
Wrong solutions: 2 at L0, 3 at L1 and L2, 4 at L3, mostly in the track's language, each a mistake learners of this language really make; each passes
sample 1 where it can and fails a hidden test. A wrong solution must fail the same way on every machine: no reliance on undefined behaviour.

**How to work: fast.** The whole track must be written in about 30 minutes. You only coordinate. `npm ci && npm run build` once. Then one
subagent (your own model) per 5 problems, **all at once**, each told its chapter, n's, levels, the points to cover and a story world of its own (school, hostel, cricket, mess, bus, shop,
festival, farm, post office, hospital, railway, library, film set, ...). Each plans its five, writes them, builds, and validates only its own items:
`node scripts/content-validate.mjs --unsafe-local <item.json ...>` until all say PASS (a TLE while the machine is busy: run that one again alone). Every command stays under 4 minutes.
Never print whole files or logs. Commit and push after each chapter (`content/launch` and `content/incoming` both). At the end `node scripts/content-launch-dupes.mjs`, then message the coordinator
(`send_message` to the session that created you) in at most 4 lines: counts, and what you trust least. No pull request. Never use an API key from the
environment. Look at the newest `rate_limit_event` before starting: at `seven_day` 0.95 or more start nothing new, push, and say so.
