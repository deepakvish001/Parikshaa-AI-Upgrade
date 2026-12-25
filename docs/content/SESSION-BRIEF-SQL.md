# Brief for a content session: the SQL course, from zero to the top

Owner (25 Dec 2026): someone who does all of it, in order, is excellent at SQL. Today there are 8 published problems (the starter
pack `sql-starter`), so everything below is new. Problems now; lessons later. Top-notch problems, hard datasets.

**Where.** `content/launch/SQL/<chapter>/problems/<slug>/` (`item.json` with `$file` for the longer texts: `reference.sql`, `alt-*.sql`,
`wrong-*.sql`, `gen.py`, `editorial.md`, `editorial.hg.md`). The curriculum (`docs/content/curriculum/sql.json`: modules, chapters, objectives, problems
per level) and the bundle's manifest are there: change neither. Four sessions work at once, each on its own branch and
modules (first message). `placement`: track `sql`, `module` the module's English title, `position` = the chapter's index in its module (from 0) x 100
+ n (from 1, easiest first). `tier: public`, slugs start with `sql-`.

**The plan: 220 problems.** Position in a module: chapter index x 100 + n, easiest first.

| # | Module | Problems | What |
|---|---|---|---|
| 1 | Reading one table | 18 (L0 10, L1 8) | SELECT, expressions, aliases, DISTINCT, ORDER BY with ties, LIMIT/OFFSET |
| 2 | Filtering and NULL | 18 (L0 6, L1 10, L2 2) | WHERE, AND/OR/NOT, IN, BETWEEN, LIKE, three-valued logic, COALESCE, NULLIF |
| 3 | Counting and grouping | 22 (L1 12, L2 10) | COUNT(*) and COUNT(col), SUM/AVG with NULL, GROUP BY, HAVING, conditional aggregation, pivots |
| 4 | Joins | 28 (L1 8, L2 14, L3 6) | INNER, LEFT, self joins, anti and semi joins, many-to-many, fan-out double counting, range joins |
| 5 | Subqueries and set operations | 22 (L1 4, L2 12, L3 6) | scalar, correlated, EXISTS and NOT EXISTS, NOT IN with NULL, UNION ALL, INTERSECT, EXCEPT, relational division |
| 6 | Text, dates and CASE | 18 (L1 6, L2 10, L3 2) | string functions, splitting, strftime, month ends, ages, calendars with missing days |
| 7 | Window functions | 32 (L2 16, L3 16) | ROW_NUMBER, RANK, DENSE_RANK, NTILE, LAG/LEAD, running and moving totals, ROWS against RANGE, FIRST_VALUE, top N per group, percentiles, median |
| 8 | CTEs and recursion | 16 (L2 6, L3 10) | step by step queries, series, trees and paths, bill of materials, graph reach with a cycle guard |
| 9 | Analyst patterns | 28 (L2 6, L3 16, L4 6) | gaps and islands, sessions, streaks, funnels, retention cohorts, overlapping intervals, latest row per key, deduplication, attribution, slowly changing prices |
| 10 | Interview and top level | 18 (L3 8, L4 10) | several ideas at once, tricky ties and NULLs, efficient rewrites, data quality hunts |

**Every problem.** `sql-problem@1` as in `docs/content/prompts/sql-problem.md` and `content/samples/sql/` (read one easy and one hard sample
only), SQLite dialect, our own story and data, English with its Hinglish, a short editorial (`form: standard`, about 200
to 300 words), 3 hints, 1 to 3 approaches.
**Hard datasets, at least:** L0 and L1 8, L2 10, L3 and L4 12, of these kinds: sample 1 to 2, empty, null, ties, duplicates,
fewer-rows, edge (month ends, leap day, one group only, unmatched rows on each side, zero and negative amounts) and 2 `many-rows` from a
seeded `gen`. **Wrong queries:** 3 at L0 to L2, 4 at L3 and L4: the ones people really write (INNER for LEFT, a condition on the
right table in WHERE, COUNT(*) for COUNT(col), RANK for DENSE_RANK, NOT IN with NULL, a join that multiplies rows, no
tie-break, default window frame). Each must pass the sample and fail a hidden dataset.

**How to work: fast and cheap.** You only coordinate. One subagent (your own model) per 5 problems, four at a time, told its module, levels, story
world and the stories already used. It plans all problems first (idea, trap, tables), writes, then validates all its items
together: `npm ci && npm run build` once, then `node scripts/content-validate.mjs --unsafe-local <item.json ...>` until every item says PASS.
Every command stays under 4 minutes: after a wait of 5 minutes a subagent's whole context is paid again.
Never print whole files or logs. Commit and push after each chapter. At the end: `node scripts/content-launch-dupes.mjs` and the whole
bundle with `--no-run`; then message the
coordinator (`send_message` to the session that created you) in at most 5 lines: counts per level and what you trust least. No pull request. Never use an API key from the environment; nothing goes to
staging: the coordinating session imports it. Look at the newest `rate_limit_event` of your session before each round and
stop starting work at `seven_day` 0.88, with everything pushed.
