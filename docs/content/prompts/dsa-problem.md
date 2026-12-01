# Prompt: DSA problem (schema `dsa-problem@1`)

Paste: `_shared-rules.md`, this prompt, `docs/content/schema/common.schema.json`,
`docs/content/schema/dsa-problem.schema.json`, and one sample from `content/samples/dsa/` (or, for the DSA + CP
curriculum, one finished problem of the same level from `content/launch/`) as the model answer. Then the request
block at the bottom, filled in.

---

Write ONE coding problem as a `parikshaa.content/dsa-problem@1` JSON object, in simple English with its Hinglish
translation (shared rule 5).

**The problem**
- Idea: the pattern in the request. Story: Indian everyday life (a chai stall, a metro line, a hostel, an exam hall),
  ours, 3–6 sentences, then the task in one bold sentence.
- Input is read from standard input, output written to standard output. Say the exact format in `input_format` and
  `output_format`, including what to print when there is no answer or the result is empty.
- `constraints` and `constraints_structured`: every variable's min and max. Choose maxima so the largest test input
  and its expected output each stay under 1 MiB (aim for 900 KB at most; the runner takes 1 MiB until slice P37),
  e.g. n ≤ 10^5 with values ≤ 10^6. If any value or answer can pass 2^31 − 1, say the bound and make starters use
  64-bit.
- `statement_rules`: case, ties, no-answer, multiple answers, empty output, floating point (prefer integers). Each
  rule also appears in the statement.
- `glossary` (when the request asks): the words of the statement a learner at this level may not know yet.

**Solutions** (`solutions`)
- `reference` in all five languages: `c`, `cpp`, `java` (class `Main`), `python`, `javascript` (Node, read all of
  stdin with `require("fs").readFileSync(0, "utf8")`). Fast I/O: C++ `ios::sync_with_stdio(false); cin.tie(nullptr);`,
  Java `BufferedReader` + `StreamTokenizer` or manual parsing, never `Scanner`; C `scanf`; Python
  `sys.stdin.buffer.read().split()`. Build output in one string and print once.
- The Python reference makes every expected output, so it must finish the largest test well inside its time limit.
  For an L3/L4 problem where it cannot, set `expected_from: "cpp"` and keep the Python reference anyway (the platform
  uses `cpp` only from slice P35g; until then the Python reference still makes the outputs, so size the tests for it).
- `brute`: the obvious slow solution, in Python, plainly correct.
- At least two `wrong` solutions a learner might really write, each with `expect` and `why`: an O(n^2) one
  (`TLE`, in Python or C++), an `int` overflow (`WA`, in C++ or Java), an off-by-one or a missed edge case (`WA`).
  A wrong solution whose result the language leaves undefined (division by zero, reading past an array) is
  `expect: "FAIL"`, not `RE`.

**Starters** (`starters`, all five languages): a function stub with the right parameter and return types (64-bit
where needed) and the full input/output code around it, so the learner only fills the function. The stub returns a
default (0, empty) so it compiles and fails. In Java, put the input helper class (`In`, on `BufferedReader` +
`StringTokenizer`) between a line `// fold:start In` and a line `// fold:end`: the editor will fold it away (slice
P46).

**Tests** (`test_plan`, PROBLEM-STANDARD §4), with only these group names: `samples` (2–3, visible, each with an
`explanation`), `minimal` (2+), `boundary` (min and max of every variable), `edge` (5+, from the type checklist: all
equal, sorted, reverse sorted, all negative, answer at the start/end, ...), `random_small` (10+ via a generator; L0:
5+), `random_large` (3+ near the maximum), `anti` (inputs that make each wrong solution fail: max n for O(n^2),
values that overflow `int`), `output_edge` (0, -1, empty, largest answer). Totals: L0 ≥ 15, L1 ≥ 20, L2 ≥ 30, L3 ≥
40, L4 ≥ 50. Literal tests ≤ 2 KB; anything larger comes from `generators`. If the request names the curriculum's
kinds of test, write them in these groups: basic → `minimal` and `random_small`, edge → `edge`, corner → `boundary`
and `output_edge`, hard → `anti`, long → `random_large`.
- `generators`: Python 3 programs. Read ONE line of space-separated arguments from stdin (e.g. `n maxv seed`), seed
  `random.Random(seed)`, print one test input. No files, no network, no time-based randomness. Each finishes in a
  few seconds (the runner stops a producing step at 10 s).
- `validator`: Python 3, reads one input, exits 1 with a message if any constraint is broken.
- Leave `expected` out of generated tests; give `expected` on literal tests only when you are sure. The platform
  computes expected outputs from your Python reference and holds every other reference to them.

**Limits**: `time_ms` per language (C/C++ ≈ 4× the reference's worst case, at least 1000; Java 2× C++; Python and
JavaScript 3× C++), `memory_mb` 256. A reference that takes more than 25% (C, C++) or 50% (Java, Python,
JavaScript) of its limit on its slowest test gets a warning: give it room.

**Hints**: 3 rungs, no code: (1) what to notice, (2) which tool or structure, (3) the key step of the optimal idea.

**Editorial** (`editorial`, Markdown, EDITORIAL-STYLE.md §1–§3). `##` headings exactly: `Problem`,
`Understand The Problem`, `Coming Up With The Solution`, `Writing The Solution`, `Testing / Reflection`.
- Understand: first line "Let's not jump to a solution...", a Note to ask questions, the statement broken into bold
  parts, the function signature, then Q&A headings for the input (empty? sorted? duplicates? negative? range?
  overflow?) and output, each answered in one word or a range.
- Coming Up: 3–4 examples, each followed by "**Why this example?**"; the one chosen and why; observations; the
  "start at index 0" walk line by line; complexity boxes (O(n log n) → sorting/heap, O(n) → one pass with a set or
  map, O(log n) → binary search, DP table...); `### Brute force`, `### Better` (when there is one) and `### Optimal`
  with the journey between them, including at least one tempting wrong turn and why it fails ("**But this gives
  the wrong answer!**"), a recap, pseudocode.
- Writing: one line, sanity-check list (every variable used? bounds `<` or `<=`? empty input? 64-bit?), then the
  line `[[code-tabs]]` (the platform puts the five references there).
- Testing / Reflection: a dry run on the chosen example (`[[visual:<id>]]` pointing to a `dry-run` visual with 5–12
  frames), time and space complexity with how they come, 3–5 interesting observations, common mistakes, related
  problems (our slugs from the request), interview follow-ups, revision card. Last line in bold.
- `> **Note:**` callouts: at least three for `form: long`, at least one for `standard` (and as many "**Why this
  example?**"). Length: `editorial_length` from the request (form `long`: about 7,000–8,000 words; `standard`: as the
  request says). Long means deeper, not padded: more examples worked in full, more wrong turns explained, a proof
  sketch of why the optimal is right, follow-up variants solved.
- **Level L0** (EDITORIAL-STYLE §2a, CONTENT-FORMAT §4): step 2 may have one approach, the optimal one, under
  `### Direct approach` (in the Hinglish: `### Seedha tareeka`) instead of `### Brute force` → `### Optimal`, and
  800 words are enough (`editorial_length.target_words` from the request; the validator holds an L0 editorial to
  the lower of that and 800). Keep the 5 `##` headings, the examples with "**Why this example?**", one wrong turn,
  `[[code-tabs]]` and the dry run. `approaches` still has 2 entries (the schema's minimum): a short `brute` and the
  `optimal`. The full brute → optimal shape is still taken at L0 when the request asks for it.

**Also**: `approaches` (brute/better/optimal with time, space, a two-line summary), `visuals` (at least one
`dry-run`: `data.frames` = list of `{step, note, vars}`; the traced format `parikshaa.visual/trace@1` comes with slice
P04 and the request says when to use it), `revision_card`, `related` (only slugs from the request).

**Translation** (`translations["hi-Latn"]`, CONTENT-FORMAT §2h): `title`, `statement`, `input_format`,
`output_format`, `constraints`, `statement_rules` (each rule the item has), `hints` (all, in order), `approaches`
(each `{name, summary}`, matched by `name`), `editorial`, `test_plan` (each group that has sample explanations:
`{group, tests: [{explanation}]}`, matched by `group`, tests in order), `visuals` (each `{id, alt, data}` with only
the text inside `data`, such as frame notes, matched by `id`), `revision_card`, `glossary` (`{term, meaning}`, by
`term`). The Hinglish editorial's headings are `## Samasya`, `## Samasya samjho`, `## Hal tak pahuncho`,
`## Code likho`, `## Jaancho aur seekho`; "Why this example?" is "**Kyun ye example?**"; the sub-headings and Notes
as many as in English; it meets the same `target_words` (85% at least). Code blocks, `[[code-tabs]]`,
`[[visual:<id>]]`, every inline `` `code` `` span (never translated, as many times: `` `1 ≤ n ≤ 10^5` `` stays as it
is) and every number exactly as in the English, in the statement, formats, constraints and hints most of all: a
difference there is an error. The words around the code in `input_format`, `output_format` and `constraints` are
translated too ("Har string me `1` se `10^5` letters hain"). In a folder bundle the Hinglish editorial is its own
file: `{"$file": "editorial.hg.md"}` next to `editorial.md`. **English on purpose:** only when the request says the
statement stays in English (the chapter that teaches reading English contest statements), leave `statement`,
`input_format`, `output_format` and `constraints` (and any statement rule the request names, by its path, such as
`statement_rules.no_answer`) out of the translation and list them in its `keep_base`; translate everything else.

---
**Request**
```
slug: <slug>            version: 1          tier: public  (premium problems wait for the problem lock, P40)
difficulty: <easy|medium|hard>   level: <L0|L1|L2|L3|L4>   rating: <800-2400>
pattern: <e.g. sliding-window, monotonic-deque>
topics: <labels>        related slugs: <2-4 of ours>
editorial_length: {"form": "long", "target_words": 7000}
text_language: en       translations: hi-Latn       author: <name>
placement: {"track": "<slug>", "module": "<title>", "position": <n>}
glossary (optional): yes, for <who>       expected_from (L3/L4 only): python | cpp
reserved (optional): true, for checkpoint <id>
variants (optional): params and 2-5 sets, used as {{name}} in statement and every solution
keep_base (optional): statement, input_format, output_format, constraints   (English on purpose, CONTENT-FORMAT §2h)
```
