# Brief for HLD Problems (H0 to H10): lanes and writers

Owner (29 Dec 2026): a whole course of **system design**, fresher to senior: 380 questions, 11 stages, 104 chapters (`docs/content/curriculum/language-tracks.json`, `"family": "hld"`; plan [HLD-PLAN.md](../learn/HLD-PLAN.md)). One question for each `cover` line, in that order. Nothing is judged by AI: a key, a number with its tolerance, tests, or a simulator decide.

**Ours only.** Open no site, course or book, and never write from memory of one. A URL shortener belongs to everyone; the story, numbers, rules, words and tests are yours. **No real company, product or cloud service is named** (not as an example either); common open terms (DNS, TCP, HTTP, B+ tree, LSM, Raft) are fine.

## 1. What every question must be

- **Complete.** A person with only the statement (and the starter) can answer: every number, unit, rounding, tie, order, refusal and second same call is said. Nothing has to be assumed; "at least", "at most", "in all", "at the peak" stand where they decide.
- **Short.** Its first sentence says the task. A stem has 20 to 90 words, a case brief 90 to 200, a coding statement 130 to 280 (a simulator, an H9 or H10 system up to 360).
- **Simple.** English a beginner reads once. Hinglish in Roman letters, `tum`, technical words in English, the way a good Indian teacher speaks. It says the same, with **the same numbers as digits and the same `code` words**: this is the most common failure, in constraints too. Do not write "do" beside "2", nor "one" where the other side has "1".
- **True.** Facts hold today and in general; where systems differ, the question says the rule it uses. Prices, speeds and limits are given in the text, never "as is well known".
- Slugs: `hld-` and 3 to 6 plain words of the story; titles 3 to 8 words, unlike any other, `title_hg` too. Stories from Indian daily life, each used once in a chapter.

## 2. Chapters of choices and numbers (`"language": "mcq"`)

Form: [mcq-example-hld.txt](mcq-example-hld.txt), whole. Source `content/incoming/mcq/<chapter>.txt`; build `node scripts/content-mcq.mjs build <file>`. `level:` is the card's: L0 and L1 `easy`, L2 `medium`, L3 `hard`, in the card's order. `topics:` one to three plain topics. `time:` 60 to 90 easy, 90 to 150 medium, 150 to 240 hard (a number that needs working: up to 300).

- **A cover line that says "brief" or "same brief"** is asked about one case brief, `passage: <id>`, shared by all such lines of the chapter; write `--- passage` and `--- passage_hg` once, with the first of them. The brief is a small real thing: who, how many, what hurts, what is promised, a table or a diagram in a ```text fence when it helps. It must not give an answer away, and each question must need it. (A brief may start with the second or third question.)
- **Choice.** One right answer without argument, four options of one kind and about one length. A wrong option is a real mistake of a real engineer, and is wrong **because of something in the brief**; its line says what. Ask for judgement (what first, which one, what breaks, why), not for the meaning of a word. `--- options_hg` whenever the options are sentences. Never quote an option's letter.
- **A cover line that starts with "number:"** has a number for an answer: `answer`, `tolerance`, `unit`, `unit_hg`, a `--- solver` that works it out from the facts in another way than the text, and 2 to 4 `--- mistakes` (each outside the tolerance). Tolerance `0` for exact counts; `2%` to `10%` when people round on the way: wide enough for every honest rounding, narrow enough to refuse each mistake. The stem gives all facts, says 1 GB = 1,000,000,000 bytes or whichever it uses, 1 day = 86,400 s, and what to round to. The unit asked is one a person would type a small number in (12.5 Gbps, not 12500000000).
- `why` 60 to 160 words: the working step by step, then why the tempting answers fail.

## 3. Coding chapters (`"language": "python"`)

Form: [compact-example-hld.txt](compact-example-hld.txt) whole, and [COMPACT-PROBLEM.md](COMPACT-PROBLEM.md) for the parts (its counts of tests and its `dry` do not hold here: no `dry`, no `viz`, only `py`). Source `content/incoming/compact/<stage>/<chapter>/<NN>-<slug>.txt`; build `node scripts/content-compact.mjs build <folder>`. `level:` as in the card; `rating:` L0 1000, L1 1150, L2 1400 to 1550, L3 1700 to 1900. `related:` 2 to 4 slugs of your own chapter (in H9: of your own cases). `topics:` `system-design` and one or two plain ones.

- The learner writes one class or function to a contract; the program around it (the **driver**) plays the rest: the clock, the network, the servers, the failures. All of these are fake and fixed: `now` is passed in, a lost message is a line of the input. **No real time, sleep, thread, randomness or hash of Python's own** (`hash()` changes by run): when a hash is needed, the statement gives a small formula and the driver has it as a function.
- **Input:** the first line is the number of lines after it, always; the build checks it. Then command lines of words and whole numbers, or one JSON object a line for records. Never depend on dict or set order; say the order of every list.
- The interesting case (a crash between two steps, a repeat, a late message, a node that comes back) must come up **often** in what `gen` prints.
- **Tests, at least 18:** samples 2, minimal 1, boundary 1, edge 5, random_small 5, random_large 2, anti 2. **Wrong solutions:** 2 at L0, 3 at L1 and L2, 4 at L3: each a design mistake people make, passes sample 1 where it can, caught by a test. No `TLE` needed.
- `brute`: a second solution of your own in another shape (replay the history, plain lists, try everything). It is what proves the reference, so never a copy of it.
- Learner's part 10 to 60 lines (H9, H10 up to 110). The starter runs and fails. Editorial's parts together 220 to 420 words in each language: `optimal:` why this design, `mistake:` the design mistake, `last:` one sentence to keep.

## 4. Simulators (H8, and in H10 where the line says so)

Form: [compact-example-hld-sim.txt](compact-example-hld-sim.txt), whole. The learner returns a **design**; the simulator sends the traffic; the program prints each need with `ok` or `fail` and nothing more.

- `=== sim` holds `simulate(need, design)` (exact: integers or `Fraction`, no floats in a comparison) and `report(need, design)`, a list of `(name, ok)`. It starts with `bad_design(design, limits)` (given by the build). `#@ sim` in `py`, `brute` and `gen` stands for it. The checker comes by itself: it runs the printed design again and accepts **every** design that holds; never write one.
- The program prints two lines a case: the design as JSON (`null` for `None`), then the report (`no design`). Say in the statement that any design that holds is right, and that `simulate` and `report` may be called.
- **The statement gives the whole model**: every formula, order of steps, limit and range of the design's numbers. 3 to 5 needs. A `cost` need always, tight enough that more servers everywhere fails.
- Budgets come from the cheapest design plus 0 to 5%; about one case in six can have no design, unless the card's line makes no sense that way. `gen` finds the cheapest with its own search.
- Each problem has a simulator of its own, 15 to 45 lines, only what this story needs. Several `need`s in one test, so that no fixed answer passes.
- The brute tries every design of a small range and must find one whenever there is one in the small tests (use `nobrute` for the large ones).

## 5. A lane's session: how to work

You run one lane on a machine of your own. **Write only under `content/launch/<your stages>/`** (and `content/incoming/`, which git ignores, and `/tmp`). No other file, no pull request, no `gh`, no other branch than yours.

1. `git fetch origin deepakvish001/gracious-clarke-j01mce && git checkout -B claude/hld-l<n> FETCH_HEAD`, then `npm ci && npm run build`.
2. Start **one writer agent a chapter, all at once, at most 15 at a time** (in H9 one agent for two systems). Its prompt: the chapter's slug, "read docs/content/SESSION-BRIEF-HLD.md sections 1 to 4 and 6 and the example files it names, and follow it", its scratch folder `/tmp/ck/<chapter>`, and the `related`, titles or stories you want kept apart.
3. When a chapter reports, start a **fresh solver agent** for it (it sees no source, no solution, no item):
   - choices and numbers: `node scripts/content-mcq.mjs blind <file> > /tmp/blind/<chapter>.json`; the solver answers each by itself, shows its working, writes `{"<slug>": "<option's text or number>"}` and lists what is unclear, arguable or gives itself away; then `node scripts/content-mcq.mjs marks <file> <answers.json>`;
   - code: `node scripts/content-queue.mjs pack /tmp/blind/<chapter> content/launch/<H>/<chapter>`; the solver reads each `problem.md` and `starter.py` and writes `answer.py` in that folder, once, and may run the samples; then `node scripts/content-queue.mjs grade /tmp/blind/<chapter>`.
   Settle every difference by working it out again. If the question left something open, mend the **question**, not the solver. A question that was mended in its substance is solved again by another fresh agent.
4. Read two questions of every chapter yourself, as a learner. Send back what is dull, long, wrong or obvious.
5. Commit and push at three or four milestones, not after each chapter: `git push -u origin claude/hld-l<n>`.
6. At the end: `node scripts/content-queue.mjs status content/launch/<H>` for each stage all PASS, and `node scripts/content-launch-dupes.mjs | tail -5`. Then send the coordinator (the session that created you, `send_message`) **four lines**: counts by stage and kind · last commit · how many the solvers got wrong and why · what you trust least. If you must stop early, push and say what is missing.

## 6. A writer agent: how to work

1. `node scripts/content-compact.mjs card <chapter>`. Decide all the questions of the chapter before you write any: story, numbers, what each teaches that the others do not.
2. Write the sources (there is one final `.txt` for each; never a "raw" copy to rebuild from). Scratch only in `/tmp/ck/<chapter>`.
3. Build, then **`node scripts/content-queue.mjs check content/launch/<H>/<chapter>`** (timeout 600000 ms). Never call the validator yourself: the queue shares the machine, runs the cheap checks first and remembers what passed. Mend the source, build, check again.
4. Done when all say PASS. Read each statement once more with only the starter in hand.

No git, no installs, no change to scripts or docs, no agents of your own, no question back: decide. Pipe long output through `tail`. Reply in at most 5 lines: how many PASS, the slugs, what you trust least.
