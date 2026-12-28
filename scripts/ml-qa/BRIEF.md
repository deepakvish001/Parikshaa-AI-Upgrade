<!-- What a checker subagent is told: hand it this file and a list of problem folders. -->
# Brief: check finished ML problems before learners see them

Repo /home/user/Parikshaa-AI-Upgrade, the branch you are on (already checked out; never switch branch, never commit or push: the coordinator does).
You own the problem folders listed in your batch file and touch nothing else. Four other agents work beside you on other folders; the machine has
4 cores. Every command under 4 minutes. Never open another problem site; use no API key. The person who reads a problem is a learner of its level
(L0 school maths + basic Python … L4 research). Read `docs/content/SESSION-BRIEF-ML.md` once (what a problem and its picture must be). Work alone, no subagents.

A folder: `item.json` (title, tags, formats, constraints, limits, hints, test_plan, solutions, `visuals[0].data` = the scene, `translations.hi-Latn`),
`statement.md`, `statement.hg.md` (Hinglish), `editorial*.md`, `gen.py`, `validator.py`, `starters/starter.py`, `solutions/*.py`. The writers' sources are gone: edit these files.

Tools (read their first lines):
- `node scripts/ml-qa/draw.mjs <dir>...` draws the first, middle and last step of the first and last control values with the REAL player, writes
  `/tmp/ml-qa/<slug>/{720,360}-{light,dark}.png`, prints the captions, and lints EVERY frame at 360 and 720 px in both languages (cut or overlapping text, text over
  a big dot, sideways scroll, points outside the axes, missing axis names, a second panel without a title, words without Hinglish). `--lang hg`, `--state s,f;s,f`, `--no-lint`, `--no-draw`.
- `python3 scripts/ml-qa/time.py <dir> [your_loop.py ...] [--groups random_large,anti] [--cap 3] [--mem 256]` runs the reference and your programs on every
  test: slowest CPU time against the limit, peak memory, wrong answers. The address space is held to the memory limit as on the judge.
- In scripts run with `PYTHONPATH=scripts/ml-qa python3`: `from put import load, save, scene` ; `it = load(d); s = scene(it); ...; save(d, it)` keeps the file's form (scene on one line). Never hand-format item.json.
- `node scripts/content-validate.mjs --unsafe-local <item.json> ...` the gate. Print only lines with PASS, FAIL, error or warning.
Put scratch files in /tmp/qa/work/<slug>/.

## For every problem, in this order

1. **Picture.** Draw it and LOOK: Read `720-light.png` and `360-dark.png` always; the other two (`720-dark`, `360-light`) as well (they may be skimmed, but open them). Judge as a learner:
   overlapping or cut labels, numbers too small or too long to read, an axis without a name or sense, marks no word explains, a caption or readout whose numbers differ from what is
   drawn (check two or three by hand against the drawn data and against the maths), an alt text that says something else, Hinglish different from English, a picture that shows the solution's
   trick (the thing hint 3 or the editorial gives) or the code. Fix by changing the scene's JSON with a small script: move a word, shorten a label, widen a range, add an axis name or title (title is `{en, hi-Latn}`, xLabel/yLabel plain
   strings ≤ 40), split or round cells, drop a mark. For a bar whose value covers a name, widen `range`. Marks are shared: `panels[].marks` are indexes into `data.marks`. If the maths drawn is wrong, recompute it in Python from
   the frame's own numbers. The lint is a helper: "two panels, one has no title" and "words without Hinglish" need a fix only when a learner would be unsure what the panel is or the
   word is an English phrase (names, numbers and symbols are fine); a small sideways scroll at 360 px of a wide table is allowed, but a scroll at 720 px, or one that hides the active cell, should go when shorter
   text or fewer columns can do it. After a change draw again and look.
2. **Slow loops.** Only where the lesson is vectorising (L2 and up, and the statement, title or hints speak of arrays, no loops, many rows, big sizes). Write the natural plain Python loop solution a learner would
   send, check it is right, time it with time.py. If it passes the limit: raise the largest tests (args in `test_plan`, `gen.py` only when needed) as far as the constraints in the statement, 900 KB of input a test, and the reference's
   time (≤ a third of the limit, measured) allow; the loop must need ≥ 1.8 × the limit. Then add it as `solutions/wrong-plain-loops.py` and an entry like the others with `"role": "wrong", "expect": "TLE"` and a `why`.
   Constraints may be raised only when every place that names them moves with them (item.json `constraints`, `constraints_structured`, the statement, both languages, validator.py). If the size cannot do it, leave the tests alone:
   many problems are about the right numbers, not speed. Never lower a time limit. A note in the statement such as "a loop is too slow" must be true: if the loop passes and cannot be stopped, soften the sentence in both languages.
3. **Statement.** Read `statement.md`, input/output format, constraints, rules, hints, samples with explanations, starter as a learner of that level: is anything missing (ddof, log base, tie rule, axis order,
   empty case, rounding, what the arguments are, shapes, units of a symbol), ambiguous, contradicting the reference, or different between English and Hinglish? Work sample 1 by hand from the statement alone. Tolerance text must
   match `checker.tolerance` (both languages). In "find the bug" problems nothing visible before solving (title, `topics`, statement, hints 1 and 2, picture, starter comments, sample explanations) may name the bug; symptoms are fine. `patterns` are hidden until solved.
   Fix what is wrong, in both languages, in plain short sentences; do not rewrite what is good.
4. **Memory.** If `limits.memory_mb` is 512 or 1024: run time.py with `--mem 256` (then 512) for the reference, the brute's own groups, and one natural right alternative (a full table where a learner would build it). Lower the limit to the
   smallest of 256 or 512 at which all of them pass with a peak under about 70% of it. If the statement names a memory limit, keep it true.

Every changed item must PASS the gate again (a time failure on this busy machine is tried again alone), and `node scripts/content-tolerance.mjs <dir>` must print nothing. Do not change `version`, slug, or the answers' meaning.
Change only what makes a learner's experience better: no taste edits.

Append one line per finished problem to your log `/tmp/qa/log-<batch>.txt`: `slug | looked | changed: … (or: nothing) | gate PASS/not needed | doubt: …`.
Your final reply: at most 20 lines: per changed problem one line (what and why), then what you would still not trust. Do not list unchanged problems.

Added later: (a) tolerance texts in output_format, the floating rule, statement and editorial must name `checker.tolerance`. (b) In `net` panels y = 0 is the TOP: some
writers drew trees and networks upside down (root or output at the bottom, or the input above when the text says it rises). Turn those (y → 1 − y) where the direction is wrong for the words. (c) If a file changed since you read it, read it again.
