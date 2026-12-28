# Brief for a content session: ML Problems (M0 to M14)

Owner (28 Dec 2026): 1,163 ML problems, from the first array to research level, written in many sessions at once; premium quality; every
small topic covered; **an interactive picture in every problem**. Your stage and chapters are in your first message; your branch is yours
alone. The coordinator joins, imports and updates the tracker. Touch only `content/launch/<your stage>/`. Open no pull request.

**Ours only.** Never open tensortonic.com, deep-ml.com or any other problem site, and never write from memory of one. The maths belongs to
everyone; the statement, story, function name, argument order, numbers, examples, hints and picture are your own. An algorithm's name is
a topic word, not a title: write "The alarm line that costs least", not "Implement optimal threshold". Papers may be named in `origin`.

**Setup (once).** `npm ci && npm run build && pip install --break-system-packages numpy==2.4.6`, then
`node scripts/content-compact.mjs manifest <stage>`.

## How to work: fast

- You only coordinate. One subagent (general-purpose, your own model) per 5 problems, **five at a time**, a fresh one each time; start the next as soon as
  one ends. A chapter's second writer is told the ideas, slugs and stories of the first. Brief it with: its chapter and `n`'s, this file,
  [COMPACT-PROBLEM.md](COMPACT-PROBLEM.md) (all of it), the whole example [compact-example-ml.txt](compact-example-ml.txt), its story world, the slugs taken.
- A writer runs `node scripts/content-compact.mjs card <chapter>`, plans all five in two lines each (idea, picture), writes each to
  `/tmp/ck/<chapter>/<NN>-<slug>.txt`, builds, then validates only its own items:
  `node scripts/content-validate.mjs --unsafe-local <item.json ...>` until all say PASS, reading only the lines with error or FAIL. A time failure on a busy machine is tried
  again alone. Every command stays under 4 minutes. It replies with one line a problem: n, slug, level, idea.
- After each chapter: count its levels against the card, check that every `cover` point is the heart of at least one problem, commit
  (`Content M5: ml-linear-regression (10 problems)`) and push. Push at least every 30 minutes, items that PASS only.
- Never print whole files or logs. No second-opinion agents. Never use an API key from the environment. Nothing goes to staging or a database.
- Before each new round read the newest `rate_limit_event` of your session. At `five_hour` or `seven_day` 0.97 or more: push, start nothing new, say so.
- At the end: `node scripts/content-launch-dupes.mjs`, fix what it names, push, and `send_message` to the session that created you in at most 5 lines:
  counts per level, points of the cards not covered, and what you trust least.

## The problem

The form is COMPACT-PROBLEM.md with these differences.

- **One language**, Python with NumPy: `=== py` with marks (it begins `import numpy as np`), and `brute` with its `code:` in **plain Python without NumPy**, written on its own from
  the statement. No `dry` part, no `[[visual]]` marker. The learner writes one function (or a small class); the driver around it reads `t` cases and prints.
- **Folders and names:** slugs start with `ml-`, 3 to 6 plain words more; `topics`: 1 to 3 plain topics of the chapter (`attention`, `linear-algebra`, `metrics`).
- **Numbers.** `checker: 0.000002` beside `%.6f` (two steps of the last decimal printed, never one: two right answers may round a step apart; the builder widens one step to two; an answer that is exact at fewer decimals keeps 0.000001) and `rules` with `floating:`. Print with a fixed form, never an array's `repr`. Make
  sure a wrong formula lands outside the tolerance: large enough values, no answer near 0 only. Say what `ddof`, log base, tie, axis order, and empty case are.
- **Formulas** in `$...$` and, on a line of their own, `$$...$$`: fractions, roots, powers, indices, Greek, sums, `\text{}`, `\cdot`, `\le`, `\hat`, `\top`, `\mathbb{E}`, `\log`, `\exp`, `\in`,
  `\|x\|`, `\partial`, `\nabla`, `\odot`. No `aligned`, no `cases`. Every symbol is named in words. The backslash in the `.txt` is a plain one.
- **Tests:** 18 to 24, each with many cases (`t` up to about 60): samples 2, minimal 2, boundary 2, edge 5, random_small 6, random_large 2, anti 2. Aim at the traps of ML
  code: overflow of `exp`, log of 0, division by a zero norm or an empty class, one row, one column, equal values, ties, a constant feature, the wrong axis
  where a square matrix hides it (use shapes that are not square), `(n,)` against `(n, 1)`, inputs changed in place, integer dtype, unnormalised input,
  batch of 1. Wrong solutions: 2 at L0, 3 at L1 and L2, 4 at L3 and L4, each a mistake people really make. No `TLE` needed; from L2 on the
  large tests should still stop a plain Python loop where the lesson is vectorising.
- **Time:** the judge has one thread and 6 s a test at most (`time: 2` in `meta`), 1 GB. A reference uses under a third of that. No randomness without a seed; give the
  random numbers in the input, or a seed for `np.random.default_rng`, whose stream does not change.
- **Kinds of question**, mixed inside each chapter: build it (most) · work it out by hand and code the closed form · find the bug (the starter holds the broken program,
  between marks, and the statement tells the symptom, not the cause) · reach the bar (train on given rows, print predictions for unseen ones; a `checker` part counts
  the right ones against the expected labels and accepts above the bar; the bar sits well under the reference and well over the obvious baseline; the
  labels are never in the input) · do the sum (parameters, memory, cache, time) · read the run (numbers of a training log; name the fault).
- **Slow start.** L0 uses one new thing and says what it is, for someone who knows school maths and basic Python. L3 joins ideas. L4 is olympiad or research
  level: the difficulty is the idea, not the length. A later problem may give the earlier parts as ready functions in the starter.
- **Stories** of everyday India, one line long, only where they help: a formula problem may simply say what the thing is for.

## The picture (`=== viz`, needed in every problem)

It sits under the statement. Learners move a control or press Play and see the idea work **on a small example of its own, never sample 1**, without being
given the code. First two lines `alt_en:` and `alt_hg:` (what it shows and what moves, a sentence or two), then a Python program on top of
[tools/scene_kit.py](tools/scene_kit.py) (read it: 150 lines, it is the whole kit; `np` is there too). It calls `scene(frames, control, ...)` once and prints nothing.

- `frames(value, ...)` returns the steps for those control values. At most 2 controls, 60 combinations, 40 frames each, 2 panels a frame, 90 KB in
  all; aim at **8 to 24 frames or slider values and under 35 KB**. No control with fewer than 2 values.
- Panels: `plot` (curves, areas, dots, arrows, boxes, words), `cells` (a matrix, a heat map, tokens, an image), `bars`, `net` (a network, a graph, a tree, a pipeline).
- Choose the picture that shows **this** problem's idea: a function and its slope at x; a loss surface with the path; a matrix whose active row and column light up;
  a boundary that turns while training; words with attention weights; a tree that grows; a queue of requests on a time line. Two problems of a chapter do not have
  the same picture.
- Each caption says what happened in this step with its numbers, in both languages, 180 letters at most, simple words. `readouts` hold 1 to 4 live values.
- Tones have meanings, the same through the scene: `MAIN` the thing being computed, `SECOND` and `THIRD` what it is compared with, `GOOD` right or best, `BAD`
  wrong or loss, `MUTE` the background. Never colour alone: the caption or a label says it too.
- Short numbers in cells (`"%.2f" % v`), at most 12 rows and 16 columns, labels that do not overlap, axes with names. Rows of a photo go down: `plot(..., y_down=True)` puts row 0 at the top.
- Axis names, readouts' names and a control's words in English are enough: the build puts their Hinglish from [tools/scene-words.json](tools/scene-words.json).
  `node scripts/scene-words.mjs <folder>` lists names it does not have: add them there (`"ml-slug: name"` when the word means another thing in one problem).
- Never gives away the answer's code or the trick a hint is meant to give.

## Before a problem is done

Every item PASS · every number in both languages the same · the brute agrees with the reference on `random_small` · the picture's numbers are computed,
not typed · the easiest problem of the chapter can be solved by someone who read only the chapters before it.
