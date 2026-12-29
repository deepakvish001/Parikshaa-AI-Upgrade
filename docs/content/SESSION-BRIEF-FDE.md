# Brief for a content writer: FDE Problems (F0 to F13)

Owner (29 Dec 2026): a whole course for the **forward deployed engineer** (FDE), "as DSA, ML and Web are": the engineer who sits with a customer and makes software or AI work on
the customer's own data and systems. 600 problems, 14 stages, 63 chapters; their order, counts, levels and `cover` points are in `docs/content/curriculum/language-tracks.json`
(`"family": "fde"`). You write **one chapter**: all of its problems. Premium quality; every `cover` point is the heart of at least one problem.

**Ours only.** Open no problem site, course or interview guide, and never write from memory of one. No real company's API, product, format or name as the customer or the vendor: ours are
invented and plain ("the courier", "the clinic's booking system"). Common practice (OAuth, HMAC, CSV rules, cursors, idempotency keys) belongs to everyone.

**What makes it an FDE problem.** It begins with a real customer situation in one to three lines: who, what they sent or asked, what hurts. The data looks like real data: records, replies, log lines, sheets, never `a[i]`. The
rules are the ones such work really has, and the trap is one that really bites at a customer. No puzzle in costume: if the story can be taken away without loss, choose another problem.

## Kinds, by the chapter's `language`

| `language` | Form | Read first |
|---|---|---|
| `python` | The compact form. Source `/tmp/ck/<chapter>/<NN>-<slug>.txt` | [COMPACT-PROBLEM.md](COMPACT-PROBLEM.md) (all) and the whole [compact-example-fde.txt](compact-example-fde.txt) |
| `sql` | `sql-problem@1`, the item's folder by hand | [prompts/sql-problem.md](prompts/sql-problem.md), [SESSION-BRIEF-SQL.md](SESSION-BRIEF-SQL.md) ("Hard datasets", "Wrong queries") and one whole folder of `content/launch/SQL/*/problems/` |
| `web` | `web-problem@1` with `setup.runs: "server"`, the item's folder by hand | [SERVER-PROBLEM.md](SERVER-PROBLEM.md) (all), [SESSION-BRIEF-SERVER.md](SESSION-BRIEF-SERVER.md) from "The problem" to "Wrong solutions people really send", and the whole folder of `web-lost-and-found-desk` |
| `mcq` | Source `/tmp/ck/<chapter>.txt` | [SESSION-BRIEF-MCQ.md](SESSION-BRIEF-MCQ.md) ("What a question must be", Core CS) and [mcq-example.txt](mcq-example.txt) |

All of it lands in `content/launch/<F folder>/<chapter>/problems/<slug>/`. Slugs start with `fde-`, then 3 to 6 plain words that name the situation, never the trick or the bug. `placement`: `track` is `fde-f<N>`, `module` the chapter's
English title exactly, `position` 1, 2, … easiest first (the compact and mcq builders do it for you). English and Hinglish (Roman Hindi with English technical terms), the same numbers and code spans in both.

## Python

- One function (or a small class) for the learner; the program around it, given in the starter, reads the cases, plays the other side (a fake API, clock, store, model) and prints. **Records in and out are JSON**: `t`, then one case a line; print
  `json.dumps(…, sort_keys=True)`, so that key order never matters. Where the order of a list does not matter, have the driver sort it. Money is whole paise; no float in an answer, or say its rounding (half up is `(2*x + d) // (2*d)`, never Python's `round`) and use `checker`.
- The standard library alone. No NumPy, network, files, real clock or randomness. **A model, an API, a queue is a small fake in the driver** that answers from the case's own data; the statement says exactly what its methods do. A fake ends the program
  with a clear message after a generous number of calls, so that an endless loop says so.
- **Tests: 18 or more** (each with many cases, `t` up to 200): samples 2, minimal 2, boundary 2, edge 5, random_small 6, random_large 2, anti 2. `brute` is a second solution written on its own in another shape. Wrong solutions: 2 at L0, 3 at L1 and L2, 4 at L3, each a
  mistake people really make at work, passing sample 1 and caught by a test. No `TLE` needed. No `dry` part.
- `gen` makes realistic records and **aims at the traps through `kind`**: equal times, repeated IDs, empty lists, missing and null fields, the limit and one past it, non-ASCII names. In random data the special case must come up often. `gen` and `valid` need their own `import json`.
- "Find the bug": the starter holds the whole broken program between the marks (put it as the stub, lines joined by ` ~ ` with their spaces), and the statement tells what the customer saw, not the cause; `patterns` may name the bug (learners never see it).
- `related`: 2 to 4 slugs that exist: of your chapter, or of ML, Web, SQL, Python tracks. `topics`: 1 to 3 plain words (`apis`, `data-cleaning`, `llm`, `agents`, `retrieval`, `evals`, `logs`, `security`).
- An optional picture (`=== viz`, kit [tools/scene_kit.py](tools/scene_kit.py), form in [SESSION-BRIEF-ML.md](SESSION-BRIEF-ML.md) "The picture"): make it for **the two problems of the chapter whose idea moves in time or space** (a time line of tries, a window sliding, records joining into groups). Leave it out of the rest.
- An L0 can be solved by someone who knows loops, strings and dicts. L3 joins ideas: the difficulty is in the situation, not the length. A reference is 10 to 60 lines between its marks.

## SQL, servers, choice questions

- **SQL**: every table is the customer's: odd names, codes, flags, some dirt. The statement gives what one would know on the first day. 8 or more datasets at L0 and L1, 10 at L2, 12 at L3; 3 wrong queries (4 at L3). "Repair a query": the starter is their broken query, the stem what they saw.
- **Servers**: plain JavaScript modules, `express` 5 and `zod` if needed; no MongoDB unless the point needs a restart that keeps data (a small JSON file is enough). One file or two for the learner, the rest given and read-only. 5 to 8 checks, 3+ shown and 2+ hidden; Submit within 8 s; no wait over 300 ms;
  another system is a read-only file that starts a small server on a free port inside the learner's process. 3 or 4 wrong solutions. No made-up secrets that look real: `kept-in-the-drawer`, and signatures are worked out by the check's own read-only helper or saved from an answer (read "No made-up secrets").
  Pages in "A small tool for their team" are plain HTML from the server, opened in the check's browser.
- **Choice questions**: judgement, not vocabulary. A situation with enough facts that **one** answer is best and a senior engineer would agree and can say why; the wrong options are what a clever junior does, each with its price. In a case, 3 to 5 questions share one `passage` (the customer's brief, 80 to 180 words) and
  follow each other (ask → split → first version → risk → measure); the title says which (`The clinic's no-shows: what to ask first`). Sizing questions have a `solver`. The right option is not the longest nor the only careful one. The `why` first gives the reasoning, then each tempting option's fault, and ends with what you would say to the customer.

## Names and statements

The owner's rule for every problem since 29 Dec 2026 ([SESSION-BRIEF-WORDS.md](SESSION-BRIEF-WORDS.md)) holds here too: the title names the topic, and the statement begins with the task. The customer's situation comes after it, in one or two
lines, because here it is part of the problem. The first 600 were written before the rule and were put into it afterwards (`WORDS_BASE=<commit> python3 scripts/content-words.py`).

## Before you finish

1. Everything builds, and `node scripts/content-validate.mjs --unsafe-local <all item.json of your chapter>` says PASS for each (servers first: `node packages/webjudge/dist/check-cli.js --unsafe-local <item folder>`; the browser is slow here, so one item at a time).
2. Count and levels equal the card's; every `cover` point is there; no two problems with the same idea, story line or title; warnings read, and those about languages or numbers mended.
3. Read each statement once as a learner: is every case that a test holds said? Fix what is not.

**Rules of work.** Write only in `/tmp/ck/<chapter>…` and in your chapter's folder. No git command, no build of the packages, no install, no change to scripts or docs, no other agents, no question back: decide. Keep outputs short (`| tail -8`). Reply in at most 6 lines: how many PASS, the slugs in order with their level, what you trust least.
