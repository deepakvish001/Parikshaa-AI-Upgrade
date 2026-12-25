# Content factory: DSA + CP curriculum, written in parallel lanes

Owner (29 Nov 2026): the whole curriculum in [DSA-CP.md](DSA-CP.md) / `dsa-cp.json` is to be written and launched,
all lanes at the same time. Every chapter in **simple English and Hinglish**; every problem with a **dry run**, many
tests (basic, edge, corner, hard, long), pictures only when a problem truly needs one; all original. This file is the
brief every content lane follows. The platform work that makes it publishable runs beside it
([../../learn/launch/PLAN.md](../../learn/launch/PLAN.md)).

## 1. Lanes

| Lane | Stages (dsa-cp.json `levels[].id`) | Branch | Folder |
|---|---|---|---|
| C1 | S0, S1 | `claude/learn-v2-content-s0s1` | `content/launch/S0/`, `content/launch/S1/` |
| C2 | S2 | `claude/learn-v2-content-s2` | `content/launch/S2/` |
| C3 | S3 | `claude/learn-v2-content-s3` | `content/launch/S3/` |
| later | S4–S12, one lane each or two stages per lane | `claude/learn-v2-content-s<n>` | `content/launch/S<n>/` |

S0–S3 is `launch_v1` (68 chapters, 920 problems). A lane writes **only** inside its own folders. It never edits
`docs/PREP-TRACKER.md`, `docs/LEARN-HANDOFF.md`, `docs/HANDOFF.md`, schemas, scripts or packages: what those need goes
into the lane's `content/launch/<stage>/LOG.md`, and the coordinating session (`claude/learn-v2`) copies it over.

## 2. Folder layout (one bundle per stage)

```
content/launch/S1/
  manifest.json                     # bundle manifest (CONTENT-FORMAT §3), tracks for this stage, languages;
                                    # the dsa-cp track's title and description describe the whole course
                                    # (Learn shows them), never this stage or bundle
  LOG.md                            # per chapter: status, counts, validator result, open issues
  <chapter-slug>/
    lesson/item.json                # lesson@1, base en, translations["hi-Latn"]
    lesson/*.md, lesson/*.hg.md     # long text via $file
    problems/<problem-slug>/item.json
    problems/<problem-slug>/*.md, *.hg.md, generators, references
```

Track: slug `dsa-cp`, one module per curriculum module (title from `dsa-cp.json`, English base, Hinglish title in
`tracks[].translations`; when a stage is merged, the coordinating session copies each module's English title into
`dsa-cp.json` as its `title_en`, so another stage's manifest can name it in `stages` and `checkpoints`), chapters in curriculum order, problems after their chapter's lesson (`placement.position`). Positions count across the whole module, never from 0 in each chapter: position = the chapter's index in its module (from 0, `dsa-cp.json` order) × 100 + n, the lesson at n = 0 and its problems at 1, 2, … Two items at one position in a module fail the validator and the upload. Learn reads the chapter of a problem from this position while the chapter's lesson is not published (`packages/api/src/curriculum-places.ts`), so problems may be published before their lesson. A chapter's outline is in `outlines/S<n>.json`: after a change, run `node scripts/content-schemas.mjs`.

## 3. Format: CONTENT-FORMAT v1.1

- Types and fields: [../CONTENT-FORMAT.md](../CONTENT-FORMAT.md) and `docs/content/schema/*.json`; quality:
  [../INSTRUCTIONS.md](../INSTRUCTIONS.md), [../../learn/PROBLEM-STANDARD.md](../../learn/PROBLEM-STANDARD.md),
  [../../learn/EDITORIAL-STYLE.md](../../learn/EDITORIAL-STYLE.md); prompts `docs/content/prompts/`.
- **Two languages** exactly as [../../learn/launch/F1-bilingual.md](../../learn/launch/F1-bilingual.md) §3.2 defines,
  in the schemas since slice P02b ([../CONTENT-FORMAT.md](../CONTENT-FORMAT.md) §2h; the validator and the upload
  check the mirror): `text_language: "en"`, and `translations: {"hi-Latn": {...}}` mirroring every learner-visible
  text key; long text as `x.md` + `x.hg.md`; code, tests, numbers and markers identical; numbers as digits. The
  manifest says `"languages": ["en", "hi-Latn"]`. English is **simple** (short sentences, everyday words, one idea
  per sentence); Hinglish is Roman Hindi with technical terms in English, the way a good Indian teacher speaks.
- **Dry runs** exactly as [../../learn/launch/F2-dryrun.md](../../learn/launch/F2-dryrun.md) §3.2: a `dry-run` visual
  with `data.schema = "parikshaa.visual/trace@1"`, `# viz: <step>` markers in the Python reference and the same ids as
  `// viz: <step>` in the C++ and Java references, captions in both languages, 5–12 frames (hard max 20). Every DSA
  problem gets one in its editorial; lessons get one wherever a loop, recursion or data structure changes state.
- **Pictures**: only when a problem cannot be understood without one (F3 design §3.2). In S0–S3 prefer text and dry
  runs; if a picture is truly needed, write its exact description in `LOG.md` under "Pictures needed" instead of
  drawing it, so the picture pipeline (P18–P23) can make it. (Publishing refuses an item with `media` until P20b,
  and the upload refuses MCQ `images` until P18: CONTENT-FORMAT §2i.)
- **Lessons**: the chapter's `reading.sections` from `dsa-cp.json`, in order, with `target_words` met in English
  (Hinglish mirrors it); every code block in **C++ and Java** (both, same program); worked examples as the curriculum
  says; the chapter's `quiz_mcq` count as the lesson quiz; one hands-on task where the chapter has one. A section about
  one language names it in its heading ("C++ templates", "Java: reading an exception"), and Learn's single-language
  courses leave it out of the other language's course; a section naming both, or neither, is for every learner.
- **Problems**: the chapter's `problems` counts per level, original stories and numbers, statements in both languages;
  references in Python, C++, Java, C and JavaScript (all pass); one brute force; at least 2 wrong solutions with their
  expected verdicts; a generator and an input validator; tests at least the PROBLEM-STANDARD minimum for the level
  (L0 15, L1 20, L2 30, L3 40), of every kind below (each test input and expected output under 1 MiB until slice P37
  lands; the lanes keep them under 900 KB); editorial in both languages with the 5 headings, `[[code-tabs]]` and the
  `[[visual:<id>]]` dry run. Java starters keep the input helper class (`In`) between a line `// fold:start In` and a
  line `// fold:end`, so the editor can fold it (P46). Editorial length (owner decision 11, 3 Dec 2026; INSTRUCTIONS
  §4): every new or rewritten editorial is `form: "long"` with `target_words` L0 3,000 · L1 5,500 · L2 9,500 · L3
  11,000, in English and in Hinglish, words outside code blocks; the gate fails below 85%. Depth, not filler: the
  examples, wrong turns, proof and solved variants EDITORIAL-STYLE §6 asks for at each level, checked with
  `node scripts/content-editorial-depth.mjs --strict` before an item goes in (its length line is the gate's: an error
  below 85% of the target, a warning from 85% up to it). (The 1,672 editorials the lanes wrote
  before 3 Dec are `standard`: L0 1,000, L1 2,500, L2 3,500, L3 5,000; they stay live until rewritten.) An L0
  editorial may take the short shape the gate takes since P03 (EDITORIAL-STYLE §2a, CONTENT-FORMAT §4): the 5 steps,
  with one approach in step 2 under `### Direct approach` (Hinglish `### Seedha tareeka`) instead of
  `### Brute force` → `### Optimal`, at the same 3,000 words; `approaches` still lists 2 entries (the schema's
  minimum). The full shape is still taken.
- **English inside the Hinglish.** Every chapter is in simple English and Hinglish (owner, 1 Dec 2026),
  `reading-cp-statements` too: its English-statement problems translate the statement, formats and constraints, and
  quote the statement's task line in English (a `>` quote inside the Hinglish, its numbers and `code` written once, so
  L5 holds). `keep_base` (CONTENT-FORMAT §2h) is only for a field a curriculum asks to keep in English; without it an
  English copy fails as not translated (L8).
- **Kinds of test and the schema's groups.** This brief asks for basic, edge, corner, hard and long tests; the
  `dsa-problem` schema and the validator know only the schema's group names, so every lane writes them in these
  groups (lane C2's mapping, `content/launch/S2/LOG.md` decision 1, which lanes C4 and C5 keep too):

  | Kind (this brief) | `test_plan` group(s) |
  |---|---|
  | basic | `minimal` + `random_small` |
  | edge | `edge` |
  | corner | `boundary` + `output_edge` |
  | hard | `anti` |
  | long | `random_large` |

  plus `samples` (visible, with explanations). A lesson's hands-on tests carry their own `group` (`samples`,
  `minimal`, `boundary`, `edge`, `random`; CONTENT-FORMAT §7): at least 8 tests, 2 or more each of `samples`,
  `minimal`, `boundary` and `edge`, and 1 hidden (since P03 a warning that names what is missing; an error from P07).
- **Originality**: our own stories, names, numbers and tests. Never copy or closely paraphrase Codeforces, LeetCode,
  AtCoder, CSES, GeeksforGeeks, HackerRank, books or courses; no links to them.

## 4. Checks before every push

1. `npm ci && npm run build` once (the validator runs the upload's own gates from `packages/api/dist/` and bundle
   code on the built runner), and again after pulling a change to the rules.
2. The validator takes v1.1 as it is (since LP-api, the launch preview's intake, 30 Nov 2026, and P02b): run it on
   the **stage folder itself**, never on a copy with `translations`, `manifest.languages`, `text_language` or
   `tracks[].translations` removed or `course: "dsa"` changed: `node scripts/content-validate.mjs content/launch/S<n>`:
   **every item PASS**. It checks the language rules too (CONTENT-FORMAT §2h, L1–L15: keys, list counts, code blocks
   and inline code, markers, digits, length parity, not-translated copies, Devanagari, links, the Hinglish editorial's
   headings and length; how each language reads is a warning). It runs bundle code only in a sandbox
   (Docker); a lane container without Docker uses `--unsafe-local`, which is acceptable only there: a disposable
   container, on the lane's own bundle.
   **Note for the lanes:** the older `LOG.md` entries (S0, S2, S3, S4 chapters 1–3, S5: "Validator on the stripped
   copy", "copy without `translations`", the lane's prep script) and this file before P02c told you to strip the
   v1.1 fields before validating. That no longer applies: v1.1 is the intake now. Leave those lines as history, do
   not run the prep script, and write new `LOG.md` results from the stage folder itself.
3. `node scripts/content-launch-dupes.mjs` (every slug and title once across all stages).
4. Read the validator's language warnings (L6 length, L10 Hinglish that reads as Hinglish, L11 simple English, L13
   swapped `.hg.md` files) and fix what they find; they do not fail the item, so nothing else catches them.
5. Viz markers: every `# viz:` id in the Python reference appears in the C++ and Java references and in the visual's
   `steps` (the trace harness that checks this comes with P04).

## 5. Working rules

- Commit after every chapter (`Content S<n>: <chapter-slug> (lesson + N problems)`), push to the lane branch.
  Never force-push, never push to `main` or `claude/learn-v2`.
- Write `LOG.md` as you go: chapter, problems done/target, validator result, anything a reviewer must look at.
- Work in curriculum order inside the lane. Use subagents for parallel problems inside a chapter, but run the
  validator one at a time (it compiles and runs code; parallel runs on a small machine fail falsely).
- Usage: before each chapter read the newest `rate_limit_event` of your own session (`mcp__claude-code-remote__get_session`
  for your id, then `mcp__claude-code-remote__list_events` with kinds `["rate_limit_event"]`). At five_hour ≥ 0.85:
  push, then schedule your own resume at the reset time with `mcp__claude-code-remote__send_later` and stop. At
  seven_day ≥ 0.90: push and stop.
- No secrets, keys or paid AI calls. Never publish to 21st.dev.
