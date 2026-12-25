# Brief for a content session: harder tests for the problems of S4 to S8

Owner (25 Dec 2026): the problems written before the "Hard tests" rule get the same strength. The number of tests is raised by a script
(more seeds of the same generators) in the coordinating session. This session adds what a script cannot: **new kinds of
hard tests**. 1,426 problems: S4 446, S5 306, S6 308, S7 231, S8 135; only the 945 of level L2 and L3 are in this job.

**Where.** Branch from `claude/content-cp`, one branch a session, pull request into `claude/content-cp`. Change only `gen.py`, `item.json` (`test_plan`,
`solutions`, `version` + 1) and new files in `solutions/` of an item. Never the statement, limits, samples or references.

**For each problem**
1. Read its statement, reference (Python), `gen.py` and the list of its wrong solutions. Write down for yourself the 4 to 6 ways a strong
   learner gets it almost right: a natural greedy, a wrong tie rule, one missing case, overflow, an extra log or power, deep recursion.
2. For those no test aims at: add a mode to `gen.py` (its Args comment too) and `args` rows, until `anti` has at least 5 (L2) or 6 (L3)
   tests with at least 4 different aims.
3. Add wrong solutions up to 3 (L2) or 4 (L3), one of them `TLE`: each passes the samples and is caught.
4. `node scripts/content-validate.mjs --unsafe-local <item.json ...>`: PASS.

**How to work: fast and cheap.** You only coordinate: one subagent per 15 to 20 problems, four at a time, given only the folders and the steps
above. Never print whole files or logs. Commit and push after each chapter. Stop starting work at `seven_day` 0.90. Never use an API
key from the environment.
