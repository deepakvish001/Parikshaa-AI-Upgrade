# Intake: from a writer's folder to the launch content

For the person who takes a writer's work into the repository (tracker 142w; STAGING-FINISH.md §4 lane 2G, §6.3
G1–G6). Two scripts do it, both offline, both before the import:

- `scripts/content-from-docs.mjs` reads a writer's **lesson folder** (the writer kit, [WRITER-GUIDE.md](WRITER-GUIDE.md))
  back as a `lesson@1` item (CONTENT-FORMAT §7a).
- `scripts/content-intake.mjs` takes a **delivery** (DSA editorials, lessons) into `content/launch`, through the gates
  below, all or nothing.

Run `npm run build` once first (and after changing a rule): the gates are the upload's own code from
`packages/api/dist/`. Then the stage is imported as before (docs/STAGING.md §2a). Since 6 Dec 2026 the owner's team
uploads content through the console too; intake is the repository's road for the same files, with more checks.

## 1. What a delivery is

A folder named by the item's slug, or a folder of them. Hidden files (`.DS_Store`) are left out; anything else that
is not a delivery stops the whole intake.

```
delivery/
  token-number-call/            a DSA editorial: the problem's slug
    editorial.md                the English editorial (EDITORIAL-STYLE's 4 steps)
    editorial.hg.md             the Hinglish editorial (optional: without it the Hinglish stays as it is)
  dohraao-decisions/            a lesson: the chapter's slug
    lesson.md                   the lesson (templates/lesson.md)
    quiz.md                     the quick check (templates/quiz.md)
    lesson.hg.md                the Hinglish lesson: the same file, its words in Hinglish
    quiz.hg.md                  the Hinglish quick check
    images/
      ladder.webp               every picture the lesson shows
```

**A DSA editorial** may start with front matter holding the search fields, the same keys as a brief's SEO block
(CONTENT-FORMAT §2j: English only, title ≤ 60 characters, description 120–155, 4–8 keywords):

```markdown
---
seo_title: "Token call at the ration shop in C++ and Java"
seo_description: "Print a fixed sentence around a number exactly: no extra space before the comma, no zeros in front, the full stop kept. Solved in C++ and Java."
seo_keywords: [print exact output, string formatting, beginner c++, java println]
---

## Problem
...
```

The front matter goes into the item's `seo`, never into the editorial. Nothing else of the problem comes in a
delivery: a statement, a test, a solution or a visual changes only through the full validator, on the runner.

**A lesson** is the writer kit's folder. The writer writes `lesson.md` and `quiz.md` in English; the Hinglish files are
the same files with the same sections, programs, slides table and pictures, only the words in Hinglish (the headings,
text, captions, the slides' "What happens" and its sentence, the Q/A, the card, the quiz). The search fields go in
`lesson.md`'s front matter (`seo_title`, `seo_description`, `seo_keywords`), never in the Hinglish. An optional
`author:` names the writer in the item's `authoring`.

## 2. The converter: `content-from-docs.mjs`

```
node scripts/content-from-docs.mjs <chapter folder>                 print the item as one JSON document
node scripts/content-from-docs.mjs <chapter folder> --out <dir>     write it in the repo's layout
    --base <item.json>   take the fields a writer does not write from this item
    --no-base            a new chapter: defaults and the curriculum (no placement, version 1)
    --root <dir>         the launch content (default content/launch)
```

What becomes what is CONTENT-FORMAT §7a's table. In short:

| In the folder | In the item |
|---|---|
| front matter `slug`, `title`, `stage`, `chapter`, `outcomes` (2–6) | `slug` (= the chapter), `title`, `outcomes` as "can ..." |
| front matter `seo_title`, `seo_description`, `seo_keywords`, `author` | `seo`; `authoring.author` (`generated_with: human`, `review: draft`) |
| `## [kind] Heading` | a section; the text up to the next such line is its body |
| ` ```cpp run `, ` ```java run `, then ` ```input ` and ` ```output ` | the section's `code`, captioned by the `###` heading above and the language; out of the body |
| `> [!STEPS]`, a sentence, a slides table | the section's `visual`: a `dry-run` frames@1 doc (`parseSlidesTable`); out of the body |
| `> [!STEPS]` with a numbered list | step cards, in the body as written |
| `![alt](images/x.webp "caption")` alone in a paragraph | `media` (key `x`) and `[[img:x]]` in its place |
| `**Q:**` / `**A:**` (or `**Q**:`; the colon is needed) in `[interview]` | its `qa`; the line before them stays as its body; in another section such a paragraph stays as text (a warning), so `**Q** is the rectangle` is just text |
| `**Card front:**` / `**Card back:**` in `[summary]` | `revision_card` |
| `quiz.md` | `quiz` (`correct` from the `[x]`) |
| `lesson.hg.md`, `quiz.hg.md` | `translations["hi-Latn"]`, matched part by part |
| `<!-- keep visual -->` in a section | the section keeps the visual the lesson shows there now, as it is (§2a) |
| `<!-- ... -->` | removed |
| Windows line ends (`\r\n`, a Word or Docs export) | read as `\n`: the repo always gets `\n` (lesson, quiz and editorial files alike) |

The fields a writer does not write (`placement`, `tags`, `course`, `difficulty`, `prerequisites`, `next`, `tier`,
`hands_on`, `glossary`, `version`) come from the lesson the chapter has now; `est_minutes` comes from the words (170 a
minute). In the repo's layout each section's body is a file, `sNN-<kind>.md` and `sNN-<kind>.hg.md`.

It refuses, naming the file and line: a section heading without a kind, an unknown kind, text before the first
section, a program without its ` ```output `, a 7th code block in a section, a second slides table in a section, a
slides table it cannot read (parseSlidesTable's message), a picture not alone in its paragraph, not in `images/`, not
there, not a PNG, JPEG or WebP by its bytes (SVG and GIF are not taken), over 2 MB or under 1600 px wide; a section
with no text of its own (the interview needs a line before its first `**Q:**`); `<!-- keep visual -->` with a slides
table in the same section, before the first section, or with no visual to keep; no
card at the end of the summary; a question without exactly one `[x]`, with 2 options the same, or without
`**Why:**`; and a Hinglish edition whose sections, kinds, programs, input, output, slides values, pictures, Q/A count,
questions or right answers differ from the English, or which holds search fields. Warnings: a slides table outside 5–12
steps, an example in C++ without Java (or the other way), a question without 4 options, a picture in `images/` the
lesson does not show.

### 2a. The visuals a lesson has now

The S0–S5 lessons show visuals the writer kit cannot write: `table` visuals (a decision table) and dry runs with
cells marked done, pale cells, cells compared, named pointers, more layers than a slides table has, or a `check`. When a
writer's lesson replaces one of them (the lesson at `--base`, or the chapter's lesson now), the converter keeps them:

- **The same walk.** A slides table with the same steps and the same values as a dry run the lesson has (what
  `slidesTable` in `content-briefs.mjs` shows of it, which is what the brief gives the writer) is that dry run: it
  keeps its marks, pointers, `check`, step names and typed values; the writer's sentence and "What happens" go in, in
  English and in Hinglish.
- **`<!-- keep visual -->`** in a section (with no slides table of its own) keeps the visual of the lesson's section
  with the same heading (else the one at the same place, of the same kind) as it is, its Hinglish too.
- **Anything else is named.** A visual with more than a slides table shows that neither keeps is a fault ("it would be
  lost"; intake: G3), unless its section now has another walk (or, for a `table`, a Markdown table): then a warning
  says what goes (mark it again in the editor). A dry run a slides table shows in full is the writer's to change or
  drop.

## 3. Intake: `content-intake.mjs`

```
node scripts/content-intake.mjs <delivery folder>... [--root content/launch] [--dry-run] [--json]
```

Each item is made in a scratch copy of its folder (a problem's folder, or the chapter's `lesson/`) and goes through
the gates there. Only when every item passes is anything written, and never with `--dry-run`. An item that changed
gets version + 1; one that did not is `UNCHANGED` (same version, nothing written). A lesson's pictures count by their
bytes: a picture redrawn under the same file name is a change.

| Gate | What it checks | Fails when |
|---|---|---|
| G1 | `content-validate.mjs --no-run` on the new items, one bundle per stage with the stage's `manifest.json`: the upload's gates 1 and 2 | any error: schema, rules, a language the manifest asks for (Hinglish too), the long editorial's length at its level, `seo` |
| G2 | the version and the editorial's length | `version` is not the old + 1; a DSA editorial is not `editorial_length {form: "long", target_words}` at its level (owner decision 11: L0 3,000 · L1 5,500 · L2 9,500 · L3 11,000) |
| G3 | the diff guard | a file the delivery may not hold; a problem field other than its editorials, `seo`, `version`, `editorial_length`; a lesson field other than title, outcomes, sections, quiz, revision card, pictures, `seo`, Hinglish (and `version`, `est_minutes`, `authoring`); a lesson for the wrong stage; a slug the content does not have; a converter fault; a visual the lesson shows now that would be lost (§2a) |
| G4 | depth, `content-editorial-depth.mjs --strict`, each language | a repeated paragraph, or a depth miss (examples, wrong turns, variants, proof, related, a short step) |
| G5 | worked examples (§4) through the item's `solutions/reference.py` (python3, 5 s each) | the reference prints something else, stops with an error or takes too long |
| G6 | `content-launch-dupes.mjs` with the new items in place | a slug or title used twice across the stages or by a starter pack |

**A lesson's programs** run on the runner (gate 8), which needs the Docker sandbox; intake never runs a writer's code.
When a lesson's programs or slides changed, its report says "needs a run" with the command:
`node scripts/content-validate.mjs content/launch/S1/dohraao-decisions/lesson` (on a machine with Docker, or the
runner VM). The import runs gate 8 too.

**A new chapter** (S6 and later): intake replaces lessons the content has. Make the new chapter's item with
`content-from-docs.mjs --out content/launch/<stage>/<chapter>/lesson --no-base`, give it its `placement` and `tags`,
and check it with `content-validate.mjs`.

The report, one line per item: `PASS`, `UNCHANGED` or `FAIL`, the stage, the version, the words in each language,
then each gate's problems, notes ("needs a run", "no worked example in the checked form") and warnings (the gates'
own). Exit code 0 when every item passes, 1 when one fails, 2 on a usage or setup error. `--json` for a machine.

## 4. Worked examples G5 can run

G5 runs every example written in one of these forms, in a ` ```text ` block (or a plain ` ``` `), in every language:

````markdown
```text
Input:
5
4 11 7 9 2 13 6 8 5 10

Output:
YES 15
```

```text
Input:  9876543210 Kavya
Output: Call Kavya at 9876543210
```

```text
Input        Output
7 3          1
4 1 4 0      4
```
````

- **Labelled:** the block starts `Input:`; the input is below it (or after it on its line), then an `Output:` line and
  the output. Several pairs may follow one another, each starting `Input:`. A value written on the label's line may
  go on below, lined up under it: those lines lose that indent.
- **Side by side:** the first line is `Input` and `Output` with 2 spaces or more between; the input in the left
  column, the output in the right. A row whose input runs up to the output column (less than 2 spaces between) cannot
  be split for sure: the block is skipped.
- `<TAB>` stands for a tab. An input in quotes after `Input:` (`Input: "chai  and  samosa"`) is shown, not fed; an
  example with a line `...` or a `<placeholder in angle brackets>` stands for its data: these are skipped.
- Output is compared line by line without the spaces at line ends (token by token when the item's checker is not
  `exact`); where the layout may have taken a line's leading spaces (a value on the label's line, side by side), those
  are not compared either.

On the 1,672 launch editorials (S0–S5) these forms find 3,326 examples in both languages, and all of them match their
reference (8 Dec 2026). Each pilot editorial has its sample in this form; the worked examples inside "Coming Up" are
mostly in other layouts (a line per weight, `->`), which G5 does not read: write an example in a checked form when its
output is worth checking.

## 5. The pilot

The editorial pilot (STAGING-FINISH §6.3: one item per stage and level, `65dba217`) goes through intake with every
gate passing; `packages/api/src/content-intake.test.ts` does it on a copy (the editorials as delivered, the copy's
old editorials cut short, so each is version + 1). To run it by hand on the real content, with nothing written:

```
mkdir -p /tmp/pilot
for s in token-number-call mobile-number-long kth-smallest-by-counting snack-box-packing first-broken-entry \
         equal-weight-cart-pairs first-missing-positive-shelf ring-road-chai-best-stretch every-letter-at-least-k \
         museum-solo-guard-duty; do
  d=$(dirname $(find content/launch -path "*/problems/$s/item.json")); mkdir -p /tmp/pilot/$s
  cp $d/editorial.md $d/editorial.hg.md /tmp/pilot/$s/
done
node scripts/content-intake.mjs /tmp/pilot --dry-run     # 10 UNCHANGED: the repo already has them, every gate passes
```
