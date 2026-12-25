# Brief for a content session: company-style mock assessments

Owner (25 Dec 2026): practice assessments company by company, top quality, all test cases covered. Each company has two or three timed mocks
(`docs/content/curriculum/company-mocks.json`). The problems are **reserved**: a learner meets them only inside the mock, so they must be new.

**Honest.** These are *our* problems in the style of a round as it is widely described. Never copy, reword or hint at a real question of the
company or of any problem site; never write "asked at ..." or the company's name in a title, slug, statement or editorial. No logos.

**Your companies** are in the first message. `node scripts/content-compact.mjs card mocks-<company>` prints the slots: number, level, rating, what the slot is about.
Read [COMPACT-PROBLEM.md](COMPACT-PROBLEM.md) and [compact-example.txt](compact-example.txt) and follow them whole: five references with marks, `brute`, `dry`, "Hard tests" table with its TLE rule.
Sources go to `content/incoming/compact/COMPANIES/mocks-<company>/<NN>-<slug>.txt` (`n` = the slot's number); items land in `content/launch/COMPANIES/<company>/problems/`.
In `meta`: `chapters: a, b` (1 to 3 of the card's chapters) and `related: auto`.

**What makes a good one**
- It feels like a real assessment: a clear work story (orders, rides, payments, files, messages, seats, sensors) with a real decision in it, a full statement, every rule said.
- The idea is a classic one in **new clothes with a changed rule**: a pasted solution of the famous version must fail. No two problems of a company share an idea.
- Later mocks are not easier than earlier ones; the last problem of a mock separates strong candidates. L3 needs an observation, not only code.
- "Machine coding" and "console application" slots: the input is a list of commands, the starter's `main` reads them and calls the learner's class; the statement lists every command and
  every error; answers are checked line by line.
- Tests as the table asks and more where cheap: smallest, largest, ties, repeats, zeros, impossible, overflow, the worst case for each wrong idea. Wrong solutions: what a candidate under time pressure sends.

**How to work: fast.** The whole set must be ready in about 30 minutes. You only coordinate. `npm ci && npm run build` once; then one subagent (your own model) per 3 or 4 problems,
**all at once**. Each plans (idea, changed rule, traps), writes, builds, validates only its own items: `node scripts/content-validate.mjs --unsafe-local <item.json ...>` until PASS (a TLE on a busy machine: that one again, alone).
Every command under 4 minutes; never print whole files or logs. Then `node scripts/content-compact.mjs slots content/incoming/compact/COMPANIES/mocks-<company>`, commit `content/launch` and
`docs/content/curriculum/slots` (`content/incoming` is ignored by git) and push after each company. At the end `node scripts/content-launch-dupes.mjs`, then message the coordinator (`send_message` to the session that created you) in at most 4 lines: counts and what
you trust least. No pull request. Never use an API key from the environment. The owner wants the usage limit used to the end: do not stop early for it, but push often.
