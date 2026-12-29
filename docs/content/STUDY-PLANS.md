# Study plans and company-style mocks (25 Dec 2026)

Owner, 25 Dec 2026: our own "75" and "150" lists and every such section, and mock assessments company by company. Tracker row 158.

## Study plans: 41 lists, about 2,800 places

A study plan is a short list of problems the site has already, in an order, with a page, progress and focus mode of its own.

| Section on the page | Plans |
|---|---|
| Interview lists | Interview 75, Interview 150, **Coding interview patterns** (50 patterns, 931 problems; also a course), Interview in 30 days (60), Every pattern once (100), Design round 30, **FDE 100** (79 FDE problems, 21 from SQL, pandas, ML and the web) |
| Introduction to | Programming skills: first 50, arrays and strings 40, recursion and backtracking 40, pandas 15, NumPy 20, shell 20, concurrency 20 |
| 30 days | DSA (60), JavaScript, Python, Java, C++ STL, pandas (30 each) |
| One topic, in depth | Two pointers and sliding window 40, hashing and prefix sums 40, binary search 42, strings 40, linked lists, stacks and queues 50, greedy, heaps and intervals 50, bits and maths 40, trees 50, graphs 50 and advanced 40, DP 50 and advanced 50, range queries 40, number theory and counting 40, C pointers and memory 30 |
| SQL and data | SQL 50, Advanced SQL 50 (no overlap) |
| Contest ladders | 1200 to 1600, 1600 to 1900, 1900 to 2200 (50 each), 2200 to 2500 (40) |

How it is made:

1. `docs/content/curriculum/study-plans.json` holds every plan: its words, its section (`group`, core `learn-plans.ts` `PLAN_GROUPS`), its modules and their problems.
2. `node scripts/study-plans.mjs` checks it (each problem exists, is open, once in its plan) and writes `content/launch/PLANS/manifest.json`: a track `plan-<slug>` each, all `reuse`, no item.
3. `node scripts/learn-launch-course.mjs` writes a catalog sheet for each. Run both after a change; `npm test` fails when they are apart.
4. The import (`PLANS`, after every stage it takes problems from) puts the tracks up (`content-uploads.ts` `publishPlanTracks`, `publishReuse`). A problem that is not live yet is left out with a warning: import `PLANS` again once it is.

**Coding interview patterns** (tracker 160): `interview-patterns.json` holds each pattern's problems we had and the new ones written for it (chapter and number in
`content/launch/CLASSICS`); `node scripts/interview-patterns.mjs` puts it into `study-plans.json`, before the two scripts above.

A plan's track is never offered as a course (`isPlanTrack`): not in the list of tracks, plans to follow or sheets of Practice.

## Company-style mocks: 21 companies, 62 mocks, 152 new problems

A mock is a timed practice contest in the shape of a company's round as it is widely described. Its problems are ours, new, and
**reserved**: a learner meets them only inside the mock. The page says so: "We are not connected with these companies, and these are
not their questions." No logos, no "asked at".

- Definition: `docs/content/curriculum/company-mocks.json` (rounds, minutes, slots with level and rating). Writers' brief: [SESSION-BRIEF-MOCKS.md](SESSION-BRIEF-MOCKS.md).
- Which problem is in which slot: `docs/content/curriculum/slots/mocks-<company>-*.json`, written by `content-compact.mjs slots`.
- `node scripts/company-mocks.mjs` checks the slots (present, reserved, right level, used once) and writes `content/launch/COMPANIES/manifest.json`: one track, `company-mocks`, a module per company, each mock a checkpoint of `kind: contest`.
- Import name: `COMPANIES`.

Companies: Amazon, Google, Microsoft, Meta, Apple, Adobe, Flipkart, Uber, Goldman Sachs, Atlassian, Walmart, PhonePe, D. E. Shaw,
Samsung, Zoho, TCS, Infosys, Cognizant, Accenture, Capgemini, Wipro.
