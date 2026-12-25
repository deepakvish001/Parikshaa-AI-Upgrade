# Brief for a content session: choice questions (Aptitude, Core CS)

Owner (25 Dec 2026): 800 aptitude and 520 core CS questions, premium quality, fast. They are what the first round of TCS, Infosys, Wipro, Accenture, Cognizant and
campus tests asks, and what every interview asks on OS, DBMS, networks and OOP. Topics and counts: `docs/content/curriculum/mcq-tracks.json`.

**Your topics** are in the first message. `node scripts/content-mcq.mjs card <topic>...` says what each must cover and how many. Write `content/incoming/mcq/<topic>.txt`
(a topic shared by two writers: `<topic>-1.txt`, `<topic>-2.txt`) in the form of [mcq-example.txt](mcq-example.txt): copy its parts exactly.

## What a question must be
- **Ours.** Own numbers, names, story, passage. Never a question, a sentence or a set of options from another site, book or company, and never "asked in ...".
- **One right answer, without argument.** Every condition that decides it is in the stem. Say "to the nearest rupee", "assume 365 days", "the page table is in memory" when it matters.
- **Wrong options are real mistakes.** Each comes from a wrong step a student takes, and its line says which. None is silly, none is half right. Options are of one kind and about one length. Never "all of these" or "none of these": the build moves the options.
- **It teaches.** The explanation shows the working step by step, then why each tempting option fails. Quote an option's text, never its letter. Short simple English, then the same in simple Hinglish (Latin letters), numbers and code unchanged.
- **A range.** About 30% easy, 45% medium, 25% hard, easiest first; every point of the card covered; no two questions that differ only in numbers. Mix the asked thing: value, comparison, which statement is wrong, what changes if.
- Honest times: 30 to 60 s easy, 60 to 90 medium, 90 to 180 hard.

## By kind
- **Quant**: four parts `understand`, `plan`, `solve`, `check` (and `_hg`), `shortcut` only when a real one exists, and a **solver** in every question: Python that works the answer out from the given facts in another way than the text
  (search, simulation, exact `Fraction`), and prints `{"answer": "<the right option's exact text>"}`. It must be able to disagree with you: never print a constant. Where it can, it also asserts that no wrong option fits.
- **Logical**: the same four parts. A solver wherever a machine can decide it (seating, puzzles, series rules, coding, directions, ranking, dice, input-output, data sufficiency, syllogisms over all small models): it tries **every** arrangement and asserts that exactly one answer is left.
- **Verbal**: the same four parts. The stem and options stay in English: leave out `stem_hg` and `options_hg`; everything else has its `_hg`. Grammar must be right in Indian and British usage; no question on a point the two disagree on. Reading passages: `passage: <id>` and `--- passage` (first line the title), written by you, the same block in each of its questions.
- **Core CS**: `why` and `why_hg` (60 to 160 words) in place of the four parts. Facts from the standards, true today; say the setting where systems differ ("in InnoDB", "in C++17"). A question with numbers (scheduling, subnets, paging, normal forms, windows, B+ trees) has a solver. Code in fences, at most 15 lines; what it prints must be defined behaviour: run it. Prefer "what happens here and why" to definitions.
- **Read the code** (`c-`, `cpp-`, `java-`, `python-`, `js-` topics; owner, 25 Dec 2026): `why` and `why_hg`, as Core CS.
  *What does it print*: a whole program of 5 to 20 lines in the stem's first fence, and `run: c|cpp|java|python|javascript` among the keys: the build runs it and holds the right option to its output (lines joined by a space; put options in backticks). One idea a program, one surprise a learner should be able to explain; the wrong options are what the usual wrong mental models print.
  Only what the standard fixes: no undefined or unspecified behaviour, no addresses, no hash order, no clock, no sizes that change with the machine. For "it does not compile" the right option says so. The `why` traces the values line by line.
  *Find the bug*: a short function with one bug, what it should do, and one thing asked: which line, which input breaks it, or which change repairs it (the options are different fixes, and only one is right for every input: run them all). Two thirds of them look like code from an interview or a real review, not a typo hunt. C17, C++17, Java 17, Python 3, Node.
- Data sets, tables: markdown tables in the stem or the passage. No pictures.
- Slugs name the story, not the formula (`apt-canteen-two-discounts`), titles are unique, 3 to 60 characters.

## How to work: fast
`npm ci && npm run build` once. You only coordinate. One writer subagent (your own model) per 10 to 12 questions, **all at once**; each writes its file, runs `node scripts/content-mcq.mjs build <file>` until all are built, then
`node scripts/content-validate.mjs --unsafe-local $(ls content/launch/<APTITUDE|CORECS>/<topic>/*/item.json)` until PASS. Pipe outputs through `tail`; never print whole files.

**Then the second reader, for every file, always:** `node scripts/content-mcq.mjs blind <file> > /tmp/<topic>.json`, given to a **fresh** subagent that sees only that JSON and answers every question by itself, with its working, writing `{"<slug>": "<the option's exact text>"}`
to a file; it also lists each question that is unclear, has two defensible answers or none, or whose right option gives itself away. `node scripts/content-mcq.mjs marks <file> <answers.json>` shows where it differs from the key: settle each by working it out again (fix the key, the stem or the options, or replace the question), and fix what it called unclear.

Commit `content/launch` and push after each topic. At the end `node scripts/content-mcq.mjs status` for your topics and `node scripts/content-launch-dupes.mjs | tail -5`, then message the coordinator (`send_message` to the session that created you) in at most 4 lines: counts, how many the second reader
changed, what you trust least. No pull request. Never use an API key from the environment. Do not stop early for a usage limit, but push often.
