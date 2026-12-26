# A DSA problem in one short file

`scripts/content-compact.mjs` turns this file into the whole item folder (`item.json`, both statements, the short
editorial in both languages, five references, five starters, brute, wrong solutions, generator, input validator). Write
only what is about the problem. The long editorial is a later version of the item: do not write it.

1. `node scripts/content-compact.mjs card <chapter>`: what the chapter asks for.
2. Write `content/incoming/compact/<stage>/<chapter>/<NN>-<slug>.txt` for each problem, as below.
   Whole example: [compact-example.txt](compact-example.txt).
3. `node scripts/content-compact.mjs build content/incoming/compact/<stage>/<chapter>`: makes the items, runs the Python
   reference on your samples and stops where its output is not yours.
4. `node scripts/content-validate.mjs --unsafe-local content/launch/<stage>/<chapter>/problems/*/item.json` (a disposable
   container only; `npm run build` once before). Every item must say PASS. Then `node packages/api/dist/content-visuals-cli.js --folder content/launch/<stage> --slug <slug> --unsafe-local`
   builds the dry run (`--slug` as often as needed): no problems. Fix the `.txt`, never the made files, and
   build again.

## What makes a good problem here

- **Ours.** Our own story (Indian everyday life: school, hostel, mess, cricket, bus, shop, festival, village, office),
  names, numbers, tests. Never the text or the story of a known problem, no other site named. A classic idea is fine,
  a famous problem in new clothes is not: from the second third of a chapter on, change a rule, a limit or what is asked,
  so that a pasted solution of the famous one fails; never keep its constants (1-26, 1/7/30 days, `/2` and `/3`) or its
  examples.
- **One idea per problem, no two alike.** Follow the card: the count per level, the rating band (easiest first), its
  objectives. Within a level: a warm-up, the same idea in a new setting, a twist, a stretch. Do not repeat a story or an
  answer rule inside the chapter, nor a related problem the card lists.
- **Simple words.** English: short sentences, everyday words, one idea each. Hinglish: Roman Hindi with technical terms in
  English, the way a good Indian teacher speaks; never Devanagari. The Hinglish says the same things with the same
  numbers and the same `code` spans, in the same Markdown shape, and is about as long.
- **Nothing left open.** The statement says the task in bold, the function to write, ties, the empty or impossible case.
  Never name the technique in the statement or the title.
- **Right.** The brute is the plainest correct idea, written on its own (never the reference with a slower loop): it is
  what proves the reference. Each wrong solution is a mistake learners really make, and a test catches it. From L2 on one
  of them is the slow idea with `TLE`, and an `anti` test at the largest size makes it time out with room to spare.
- **Sizes.** A test's input and output stay under 900 KB (about 10^5 numbers of 6 digits). Limits: C and C++ 1 s, Java and
  JavaScript 2 s, Python 3 s; the references should need under half of theirs. `time: 2` in `meta` doubles all of them.
- **Deep recursion.** No reference recurses deeper than 10^4 frames unless Java runs it in a `Thread` with a big stack and
  Python raises its limit; iterative is simpler. Values that pass 2^31 − 1 are `long long` / `long`; in JavaScript use
  `BigInt` only when a value passes 2^53. In C++ do not name a function `count`, `find`, `max`, `min`, `next`, `size`,
  `distance`, `gcd` or `lcm`.
- **Words.** `task`, `sample`, `points`, `note`, `walk`, `why`, `brute`, `optimal`, `mistake`, `last` together: 220 to 350
  words in each language. The gate fails an editorial under 170.

## The parts

A line `=== name` starts a part. Order does not matter; all are needed unless marked optional.

| Part | What goes in |
|---|---|
| `meta` | `n:` place in the chapter (1, 2, …, easiest first) · `slug:` (3–6 plain words, unique) · `title:` · `title_hg:` · `level:` L0–L4 · `rating:` · `topics:` · `patterns:` (kebab-case, commas; the technique) · `fn:` the function's name · `related:` 2–4 slugs of the card or of this chapter · `origin:` one sentence: the story and tests are our own, which classic idea is used · optional `extra:` tags, `time:` factor, `memory:` MB, `checker:` `tokens`, `unordered` or a tolerance like `0.000001` |
| `statement.en`, `statement.hg` | Markdown, no title and no formats |
| `input.en/.hg`, `output.en/.hg` | the formats |
| `constraints` | bullets in backticks; `constraints.hg` only when they have words |
| `vars` | one a line: `n int 1 1e5 # the sum over all cases` (type `int`, `int64`, `string`, `char`, `float`, `bool`) |
| `rules.en`, `rules.hg` | `output_when_empty:` always; `ties:`, `no_answer:`, `multiple_answers:`, `case:`, `floating:` when they apply |
| `hints.en`, `hints.hg` | three `- ` bullets: a nudge, the idea, almost the answer; no code |
| `brute`, `optimal` | `time:`, `space:`, `en:`, `hg:` (one or two sentences, 20 letters or more); in `brute` also `code:` and, on the next lines, the whole Python program |
| `py`, `cpp`, `java`, `c`, `js` | the reference, a whole program. Marks make the starter (below) |
| `wrong <name> <py, cpp, java, c or js> <WA, TLE, RE, MLE or FAIL>` | two or more. First line `why: ...` (one sentence). Then a whole program, or change blocks on that language's reference; `from: brute` after `why:` starts from the brute instead (alone: the brute itself, for `TLE`) |
| `gen` | Python after `A` (the arguments: numbers as int, words as text; `A[0]` is the seed) and `rng`; prints one input |
| `valid` | Python that reads the input with `line()`, `ints(count, lo, hi)`, `need(ok, "message")`; extra lines at the end are refused for you |
| `dry` | the step player on sample 1 (below) |
| `sample` | twice or more: the input, a line `->`, the output worked out by hand, `en: why`, `hg: why`. Sample 1 is short |
| `tests <minimal, boundary, edge or output_edge>` | tests split by a line `---`; each starts with `# what it is for` |
| `args <random_small, random_large or anti>` | one line of arguments for `gen` a test; add the word `brute`-free mark `nobrute` after the group when the brute is too slow for it (never for `random_small`) |
| `card.en`, `card.hg` | the revision card: `front:`, `back:` |
| `editorial.en`, `editorial.hg` | `task:` the question in one sentence · `sample:` why sample 1's output is that · `points:` 2–4 `- ` bullets on what the input and output mean · `note:` · `example:` a name · `walk:` a small hand walk, other numbers than sample 1 · `why:` why this example · `brute:` the plain idea and its cost at the real limits · `optimal:` the key observation and the steps · `mistake:` · `last:` one sentence to remember. The headings, sample 1, the code tabs and the complexity line are added |

**`dry`.** Mark one line of the loop (or two, three) with a trailing `# viz: <id>` in Python and the same `// viz: <id>` in
C++ and Java; sample 1 should pass it 4 to 11 times in all. The mark sits on a line the program needs: never add a
line that does nothing (`x += 0`) for it. A caption says what changed and why, with its values. Then: `watch:` the Python names used here (12 at most) ·
`vars:` names shown as chips · one line a layer, `<array, stack, queue, map, grid, tree, graph or list>: <expression> |
<label> | <JSON adapters, optional>` (a `tree` needs `{"from": "heap"}`, `"nodes"`, `"parents"` or `"trie"`; a `graph`
takes an adjacency list) · one line a marker, `step: <id> | <layer> @ <index expression> | <English caption> | <Hinglish
caption>` (the layer is its expression's name, or `vars @ 'name'`; `{...}` holds a simple Python expression, the same ones
in both captions; no functions but `len min max abs sum join`) · `end_en:`, `end_hg:` (may use `{join($out)}`) ·
`alt_en:`, `alt_hg:` what the run shows, in words.

**Counts.** samples 2, minimal 2, boundary 2, edge 5, output_edge 1, random_small 10, random_large 3, anti 1 or more; in all
at least L0 15, L1 20, L2 30, L3 40, L4 50 (more `args` lines are the cheap way there).

**Hard tests** (stage S9 and up, and every practice contest; `build` refuses an item with less). At least, by level:

| | tests in all | random_small | random_large | anti | wrong solutions |
|---|---|---|---|---|---|
| L0 | 25 | 12 | 3 | 2 | 2 |
| L1 | 30 | 14 | 3 | 3 | 3 |
| L2 | 40 | 18 | 5 | 5 | 3, one `TLE` |
| L3 | 50 | 22 | 6 | 6 | 4, one `TLE` |
| L4 | 60 | 26 | 6 | 8 | 4, one `TLE` |

More is welcome, up to 90. Numbers alone do not make tests hard: first list the ways a good coder gets this problem wrong or
almost right, then aim tests at each.
- `random_small` runs against the brute: small values and small `n` so that ties, repeats, zeros and impossible cases happen
  often; give `gen` a `kind` argument (all equal, sorted, reversed, two values, path, star, dense, answer at the edge, answer
  impossible) and use every kind.
- The generator writes each test in **under 1 second** on your machine: the server gives it 10, but runs four items at once
  beside its learners. A loop that draws until it has enough different names needs a bound the alphabet can meet.
- `anti` names its victim in the generator's `kind`: the natural greedy, a wrong tie rule, 32-bit overflow, a missing case
  of the proof, a quadratic walk, a hash with a fixed modulus, a recursion as deep as `n`, a worst case for a lazy pruning.
  At least one is at the largest size with the largest values.
- The wrong solutions are what strong learners would really send: the greedy that passes the samples, the right idea with
  one missing case, the right idea one log or one power too slow. Each must pass both samples and still be caught.
- A `checker` part when several answers are right (never "print the smallest" only to avoid a checker, unless that is the
  problem). It reads nothing of the program's idea: it checks the answer against the input.

**`checker`** (optional). A Python 3 program, run as `checker.py input expected output` (three file names): exit 0 accepts, exit 1
rejects with a one-line reason printed. It must judge any valid answer right, refuse extra or missing tokens and numbers
out of range without crashing, and stop a better answer than the reference's from passing silently (print that and reject).

**Limited questions** ("interactive"). The judge cannot talk back, so the input holds the hidden data and the starter's own
`ask(...)` reads it, counts the calls and ends the program with `Too many questions` after the limit; the learner's
function gets only what a contest would tell. All five references and starters use the same `ask`. The program
prints the answer; the limit holds by that rule. An adaptive judge is written the same way: `ask` keeps the set of
answers still possible and gives the reply that keeps the larger part.

**`chapters`** (reserved problems, in `meta`). `chapters: a, b` names 1 to 3 chapters the problem tests, `related: auto` lets the tool
pick their practice problems.

**Marks.** In each reference, `#> stub` (`//> stub` in C++, Java, C and JavaScript) and `#<` (`//<`) hold what the learner
writes. The starter gets the stub in their place; ` ~ ` (with its spaces) starts a new line in it. Mark the function's body with
`//> // TODO: your code here ~ return 0;` and main's body with `//> // read the input, solve, print`; put helper functions
and types the learner should invent between `//>` and `//<` with no stub. The starter must compile and fail the samples.

**Added for you.** `#include`s, Java's imports and the class `In` (`In in = new In(); in.nextInt()`, `in.nextLong()`,
`in.next()`; `main` says `throws IOException`; the class is `Main`), `import sys`.

**In `gen`** you may call `arr(n, lo, hi)`, `perm(n)`, `parents(n, kind)` (parents of 2..n; `random`, `path`, `star`,
`binary`, `deep`), `edges(n, m, connected, directed)`, `level_order(n, kind, lo, hi)` (`random`, `left`, `right`,
`complete`; -1 for no child, none at the end). They are written into the generator.

**A change block** (its old text must be in the program once):

```
<<<
            if x > best:
---
            if x >= best:
>>>
```
