# Content format v1.2: what a bulk upload contains (17 Nov 2026; v1.1 on 1 Dec 2026; rich blocks, `seo` and long editorials by level on 3 Dec 2026; v1.2 on 16 Dec 2026)

Tracker plan row 141, part A; v1.1 is plan row 142, slices P02b (the format and its checks) and P02c (these docs). The
owner's team writes the Learn launch content with another AI, from the prompts in [prompts/](prompts/) and the steps
in [INSTRUCTIONS.md](INSTRUCTIONS.md), and uploads it through the console's bulk upload (part B). This file is the
contract between the three: what the AI must output, what the validator (`scripts/content-validate.mjs`) checks, and
what the importer stores.

The machine-readable form is [schema/](schema/), one JSON Schema per type. Where this file and a schema differ, the
schema wins and this file is fixed. Every rule here comes from [PROBLEM-STANDARD.md](../learn/PROBLEM-STANDARD.md)
(problems, tests, gates) and [EDITORIAL-STYLE.md](../learn/EDITORIAL-STYLE.md) (how we write). Samples of each type,
all passing the validator, are in [content/samples/](../../content/samples/).

**v1.1 is additive.** Every `schema` value is still `…@1`: a v1 item is a valid v1.1 item. v1.1 adds two languages
(§2h), pictures (§2i), the curriculum's fields (glossary, reserved questions, `expected_from`, stages, checkpoints,
`lesson.course: dsa`, a group on each hands-on test; plan D20) and the rules on what may be published yet (§12). The
validator and the upload both take v1.1 items as they are: no field needs removing before a check.

**v1.2 is additive too** (16 Dec 2026, TUF-PARITY-PLAN TP1; [tp1/TP1-PLAN.md](../learn/launch/tp1/TP1-PLAN.md) §3
S0b). A DSA or SQL problem may carry five more optional fields, and a translation their words: `check` (predict the
output, "Now your turn": an inline MCQ with exactly four options), `doubts` (`[{q, a}]`, questions learners often ask),
`follow_ups` (`[{q, a?}]`, an interviewer's next questions), `facts` (short true facts, never a hint) and `video_url`
(a solution video, https). A lesson's translation may carry its own `video_url`. Every v1.1 item is a valid v1.2 item
and keeps its hash. Publishing projects these, with the problem's level, every hint rung, approaches, related problems,
topics, patterns and company claims, onto the live row (`practice_problems.extras` and `level`, migration 0100); the
gates for them (four distinct options, the key in range, text lengths, the mirror in the other language) and the
projection are lane L4a's. What a learner sees, and when (§4 table), is `publicExtras` in
`packages/core/src/problem-extras.ts`: the predict question without its answer, follow-up answers, approaches and the
video only once the editorial is open, none of it during a contest. A video plays inside Learn only from the site's
allowed hosts (Learn settings `video.hosts`: youtube-nocookie and Vimeo's player by default); any other opens as a link.

Schema keys starting `x-` are notes for the importer: `x-db` says where a value is stored today, `x-needs-platform`
what the platform must add before the value is used. Section 12 lists all of the second kind in one place. A rule
marked **(P04)**, **(P05)** and so on is designed but not in the gate yet: that slice of
[the launch plan](../learn/launch/PLAN.md) §5 adds it. Write content that meets it already. Slice P03's rules are in
the gate: the language rules L1–L15 (§2h, §2d, §2e), the L0 editorial (§4) and the hands-on test groups (§7, a
warning for now).

---

## 1. Types

| Type | `schema` value | Schema file | Stored today as | Launch scope (owner, 17 Nov 2026) |
|---|---|---|---|---|
| DSA problem | `parikshaa.content/dsa-problem@1` | [dsa-problem](schema/dsa-problem.schema.json) | `practice_problems` (kind `code`, stdin) | 1,000, public and premium |
| SQL problem | `parikshaa.content/sql-problem@1` | [sql-problem](schema/sql-problem.schema.json) | `practice_problems` (kind `code`, language `sql`) | 300 |
| MCQ / numeric | `parikshaa.content/mcq@1` | [mcq](schema/mcq.schema.json) | `practice_problems` (kind `mcq` or `numeric`) | aptitude 1,000 (quant, logical, verbal); CS and language quizzes |
| Lesson | `parikshaa.content/lesson@1` | [lesson](schema/lesson.schema.json) | `prep_lessons` + quiz (`prep_lesson_quiz`) + hands-on problems | CN, OS, DBMS, LLD, OOD tracks; C, C++, Python, Java, JS courses; the DSA + CP curriculum (`course: dsa`) |
| Project | `parikshaa.content/project@1` | [project](schema/project.schema.json) | needs platform support (section 12) | projects per language, system design projects |
| System design | `parikshaa.content/system-design@1` | [system-design](schema/system-design.schema.json) | needs platform support; estimates and concept checks map to `practice_problems` | HLD + LLD |
| Bundle | `parikshaa.content/bundle@1` | [bundle](schema/bundle.schema.json) | one upload | |

The four types Learn shows (DSA, SQL, MCQ, lesson) are the **Learn types**: only they take `translations`, `media` and
the other v1.1 item fields. Project and system-design items stay as in v1 (one language, no pictures) until Learn has
pages for them.

Shared pieces (slug, tier, tags, authoring, variants, tests, files, visuals, pictures, glossary) are in
[common.schema.json](schema/common.schema.json).

## 2. Rules every item follows

### 2a. Identity and versions

- **`slug`** is the item's stable address: lowercase letters, digits and `-`, 2–80 characters
  (`^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$`, the DB's own check). It never changes after the first upload. Problems
  (DSA, SQL, MCQ, project, system design) share one namespace; lessons have their own. A lesson's quiz questions and
  hands-on tasks become problems too (`<lesson>-q<n>`, `<lesson>-<id>`), in the problems' namespace. Use a prefix per
  type so slugs never collide: `sql-`, `apt-` (aptitude), `cs-` (CS quiz), `proj-`, `hld-`, `lld-`; DSA and lessons
  need none.
- **`version`** starts at 1 and goes up by one on every change. On upload (owner's decision, PREP-TRACKER "Faisle"):
  - a new slug is created as a draft;
  - the same slug with a **higher** version becomes the new draft (the published version stays live until the new
    one is published);
  - the same slug, the **same version and the same hash** is skipped;
  - the same slug, the **same version and a different hash**: if that version was **never published**, the draft is
    replaced (a re-upload fixes a draft without a version bump); once that version **is published**, the upload is
    refused with "raise the version";
  - a **lower** version is refused.
  A slug that belongs to a problem or lesson not made by an upload (the starter pack, one made by hand) is refused.
- **Content hash:** the importer hashes the item after `$file` references are resolved: SHA-256 of the canonical JSON
  (keys sorted, no spaces), kept with the version (`contentHash`, `packages/api/src/content-bundle.ts`).
  **v1.1, pictures:** when the item has a `media[]` entry or an MCQ `images[]` entry with a `file`, each such entry
  first gets `source_sha256`, the SHA-256 of that file's bytes as uploaded (the path read relative to the item's JSON
  file, as `$file` is; `null` when the bundle has no such file). So a new picture under the same JSON is new content
  and the version rule above applies to it. A picture from the library (`media: <reference>`) adds nothing: its
  reference is in the JSON already. An item with no picture `file` hashes exactly as in v1, so no v1 hash changed.

### 2b. Tier, tags, text language

- **`tier`**: `public` (free) or `premium` (Plus). Premium items are reviewed in full before publish; public ones are
  sampled (section 11). **Until the problem lock (P40), publishing refuses a premium DSA, SQL or MCQ item, and a
  premium lesson** (§12, `premium_unsupported`): a lesson's quiz questions and hands-on tasks are published as
  practice problems that nothing locks yet, and every lesson has a quiz. Write launch content as `public` unless the
  owner says otherwise; a public lesson can still need Plus on Learn by its place in the track (§2g).
- **`difficulty`** is the DB's `easy | medium | hard`. Problems also carry **`level`** L0–L4
  ([PROBLEM-STANDARD.md](../learn/PROBLEM-STANDARD.md) §2): L0/L1 go with easy, L2 with medium, L3/L4 with hard.
- **`tags`**: `topics` (at least one), `patterns`, `extra` (all lowercase labels such as `prefix-sum`,
  `sliding-window`, `time-and-work`), and `companies`. A company is listed only with `verified: true` and a `source`
  we can show (our interview-experience id or a public report). No guessed "asked at" claims.
- **`text_language`** is the item's **base language**: `en` (simple English) or `hi-Latn` (Hinglish: Hindi in Latin
  script). Every field of the item is in it; the other language goes in `translations` (§2h). Launch content is
  written `en` with `translations["hi-Latn"]`. Both follow EDITORIAL-STYLE §3.

### 2c. Authoring and originality

`authoring` is on every item: `author` (person or team accountable), `generated_with` (`human | ai | ai+human`),
`originality` (one or two sentences saying the story, statement, tests and editorial are our own) and `review`
(`draft → self-checked → reviewed → approved`, with who and when). The bundle manifest repeats the originality
statement for the whole batch and says what was done to check it.

### 2d. Markdown

Text fields are CommonMark with GitHub tables. Code in fenced blocks with a language (` ```python `). Maths as plain
text or `10^5`, `2·10^5`, `≤` (no LaTeX: the renderer has none). Callouts as `> **Note:**`. Three markers the renderer
replaces:

- `[[code-tabs]]`: the item's reference solutions, one tab per language (DSA, SQL).
- `[[visual:<id>]]`: the visual with that id from the item's `visuals` (or a lesson section's `visual`).
- `[[img:<key>]]` (v1.1): the picture with that key from the item's `media` (§2i).

An `[[img:…]]` inside a code span or a fenced block is literal text, not a picture. Numbers are written as digits
("3 students", not "three students") in every language, so the two languages can be compared (§2h).

**Rich blocks (format v1, 3 Dec 2026).** All of it is GitHub Markdown, so a page that does not know a block still
reads well. This is the contract between the publisher, Learn's renderer, the writer kit and the screens
([STAGING-FINISH.md](../learn/launch/STAGING-FINISH.md) §3; tracker 142v, 142w). Learn draws the callouts, step cards
and code tabs once the renderer slice (142v) is live; until then a callout shows as a plain quote.

| Block | How it is written | On Learn |
|---|---|---|
| Note | `> [!NOTE]`, then the text on the lines after it, each starting `> ` | an info callout |
| Tip, interview angle | `> [!TIP]`; a lesson section of kind `interview` becomes `> [!INTERVIEW]` | a callout; on a lesson, the "Interview angle" card |
| Mistake | `> [!WARNING]`; a lesson section of kind `misconception` becomes `> [!WARNING]` | the red "where people slip" card |
| Cheat sheet | `> [!SUMMARY]`; a lesson section of kind `summary` becomes `> [!SUMMARY]` | the yellow "Cheat sheet" callout |
| Step cards | `> [!STEPS]`, then a numbered list, each item `**Title**: text` | a grid of numbered cards |
| The old Note | `> **Note:**` text, as before (the editorial gate counts these, §4) | a Note callout |
| Code pair | fenced blocks one after the other, each another language (` ```cpp `, then ` ```java `) | one code box with a tab per language, line numbers and colours |
| Table | a GitHub table | a table |
| Dry run, slider | `[[visual:<id>]]` (the doc in the item's `visuals`); in a lesson, the section's `visual`, no marker | the player: back, play, next, a slider, a table view; in a lesson, at the end of its section |
| Picture | `[[img:<key>]]` (the item's `media`, alt in each language) | a figure: mat, caption, a loading and a failed state |
| Heading | in a lesson section, `##` for the section and `###` inside it | on a lesson, `##` is a large bold heading |

The marker line of a callout (`> [!NOTE]`) is alone on its line. Inside a callout: paragraphs, lists, tables and
inline code, never a fenced code block. An alert name not in the table is a plain quote: gate 2 warns, in any field
and language ("[!HINT] is not a callout Learn draws ... it shows as a plain quote"; `CALLOUT_NAMES` in
`content-rules.ts`: NOTE, TIP, WARNING, SUMMARY, STEPS, INTERVIEW, in any case). A DSA or SQL editorial keeps its
Notes as `> **Note:**`: the gate counts those (§4), and the Hinglish has as many (L4). A lesson has no
`[[visual:…]]` in its text: each section has one `visual`, which Learn draws at the end of the section, after its
text and its code; gate 2 refuses the marker in a lesson section's body ("is not drawn in a lesson").

**Links.** Never to another problem or course site: gate 2 fails an item that has the address of one anywhere, in
any field and language ("links to another problem site"; the list is `PROBLEM_SITES` in `content-rules.ts`:
leetcode.com, geeksforgeeks.org, interviewbit.com, hackerrank.com, codeforces.com, codechef.com, hackerearth.com,
indiabix.com, takeuforward.org, naukri.com/code360, codingninjas.com, spoj.com, atcoder.jp, algoexpert.io,
educative.io, neetcode.io); use our own slugs in `related`. **Rule L15:** every Markdown link in learner text, in
every language (a visual's data and a track's description included), points to a host on the allowed list
(`LINK_HOSTS` in `content-text.ts`: `cppreference.com`, `en.cppreference.com`, `docs.oracle.com`, `docs.python.org`,
`developer.mozilla.org`, `www.postgresql.org`, `cp-algorithms.com`; the owner may add hosts); a link to any other
host is an error. The gate reads links the way Learn's renderer does (`content-markdown.ts`): the host is the one a
browser goes to, so a name or password before it (`https://en.cppreference.com:x@example.org/`) is refused. A line
that looks like the start of a code block or a heading but opens none (` ``` ` or `~~~` with more than a language
name after it, a `#` heading that does not start its line) is an error too: Learn's renderer shows it as plain text,
so the code block or heading the author meant is not there ("line 12 shows as plain text on Learn's page").

### 2e. `$file` (folder and ZIP bundles only)

Any string value may instead be `{"$file": "relative/path"}`: the file's text (UTF-8), relative to the item's JSON
file. Long editorials, solutions and generators live as their own `.md`, `.py`, `.cpp` files next to the item, which
is easier to write, review and diff. A single-file JSON bundle has everything inline; `content-validate.mjs --pack`
makes one from a folder. For a translation, the convention is the base file's name with `.hg` before the extension:
`editorial.md` and `editorial.hg.md`, `statement.hg.md`, `explanation.hg.md` (`.en.md` when the base is Hinglish).
**Rule L13:** a `*.hg.md` file under the base, or a `*.en.md` file under `translations["hi-Latn"]`, is a warning
(the files were swapped).

### 2f. Placeholders and variants

`variants` gives per-learner variants (anti-cheat): `params` names the parameters, `sets` lists their values, at
least two sets. Every string in the item may contain `{{name}}`, its translations too (the same placeholders, field
by field). `sets[0]` is the default: the item as written, checked and shown in the console. Section 10 has the rules.

### 2g. Placement

`placement` puts the item in a track: `{track, module, position}`. The track (slug, title, description, modules in
order, free modules, and in v1.1 stages, checkpoints and translations) is declared once in the bundle manifest's
`tracks` (§3); an item placed in a track the manifest does not declare fails. `module` names the module by its
base-language title. Each item has its own `position` in its module: two items of one bundle at one position of a
module fail the upload and the validator ("give each item its own position"). On Learn, when the site sells Plus, a
lesson in a track's first modules is open to every learner and one after them needs Plus. How many modules are free
is the site's Plus setting today; the manifest's `free_modules` is kept for the placement rule, and becomes the
track's own number with P38 (§12).

### 2h. Two languages (v1.1)

Design: [F1-bilingual.md](../learn/launch/F1-bilingual.md) §3.2–§3.3, §3.6 and its amendments F1-A1 to F1-A3. Checks:
`packages/api/src/content-text.ts`. An item's own fields are in its base language (`text_language`). The other
language sits in `translations[<lang>]`: `"en"` or `"hi-Latn"`, never the item's own `text_language`.

**The mirror.**

1. A translation holds only learner-visible text, under the same keys and nesting as the item. The keys are those of
   the type schema's `$defs/text` (table below); any other key is a schema error.
2. A list is matched by the key the schema names in `x-match`; a list without one is matched by position, and then it
   has the same number of entries, in the same order.
3. Code is never translated: `src`, `starters`, `solutions`, `schema_sql`, datasets, `stdin`, `expected_output`, test
   inputs and outputs, slugs, tags, numbers held as data, `{{name}}` placeholders. A fenced block inside Markdown is
   byte-for-byte the item's.
4. `> **Note:**`, `[[code-tabs]]`, `[[visual:<id>]]` and `[[img:<key>]]` stay as they are. Editorial and aptitude
   headings use the translation language's own set (§4, §6).
5. Numbers are digits in both languages ("3 log", never "teen log").

| Type | Text keys in a translation (`→` = what a list is matched by) |
|---|---|
| `dsa-problem` | `title`, `statement`, `input_format`, `output_format`, `constraints`, `statement_rules.{case, ties, no_answer, multiple_answers, output_when_empty, floating}`, `hints[]` (by position), `approaches[]` (→ `name`: `summary`), `editorial`, `test_plan[]` (→ `group`: `tests[].explanation`, by position), `visuals[]` (→ `id`: `alt`, the kind's text keys in `data`), `revision_card.{front, back}`, `glossary[]` (→ `term`: `meaning`), `media[]` (→ `key`: `alt`, `caption`) |
| `sql-problem` | `title`, `stem`, `hints[]`, `approaches[]` (→ `name`: `summary`), `editorial`, `revision_card`, `media[]` (→ `key`) |
| `mcq` | `title`, `stem`, `passage.{title, text}` (`id` unchanged), `options[]` (by position, the same count), `unit`, `explanation`, `distractors[]` (→ `option`: `mistake`), `shortcut`, `images[]` (→ `file` or `media`: `alt`), `revision_card`, `glossary[]` (→ `term`), `media[]` (→ `key`) |
| `lesson` | `title`, `outcomes[]`, `sections[]` (by position: `heading`, `body`, `code[].caption`, `visual.{alt, data}`, `qa[].{q, a}`), `quiz[]` (by position: `stem`, `options[]`, `explanation`), `hands_on[]` (→ `id`: `title`, `task`), `revision_card`, `glossary[]` (→ `term`), `media[]` (→ `key`) |
| `project`, `system-design` | none: not on Learn yet (F1-A1). A `translations` key is a schema error; a manifest that asks for two languages gives these items the warning "not on Learn: language not required" |

A picture is shared by every language: a translation gives its `alt` and `caption`, never a `file` or `media` of its
own (§2i). An MCQ answer key is the base option's text; the translation has the same options in the same order, so
the key holds in both.

**The manifest** (§3) says which languages every item of the bundle must have: `languages: ["en", "hi-Latn"]` (the
base and the translations together). Its `text_language` is the language of the tracks' own titles, descriptions and
module names (default `en`), and `tracks[].translations["hi-Latn"]` gives them in the other language: `title`,
`description`, `modules` (the same count, in the same order), `stages` (stage titles, the same count) and
`checkpoints` (`{id, title}`, by id). Every launch bundle declares both languages.

**Kept in the item's language on purpose (`keep_base`).** Some text may stay in the base language by design, where
the curriculum asks for it: say an English contest statement the learner practises reading (DSA-CP §5d). The
translation says so with `keep_base`, a list of the fields it keeps, a nested one by its path:

```json
"translations": { "hi-Latn": { "title": "Eye camp ki token slips", "hints": ["…"], "editorial": "…",
  "keep_base": ["statement", "input_format", "output_format", "constraints", "statement_rules.no_answer"] } }
```

- Only the text the learner is asked to read, as each type's schema lists it (the enum of its `keep_base`):
  `statement`, `input_format`, `output_format`, `constraints` and `statement_rules.<rule>` (DSA); `stem` (SQL);
  `stem`, `passage.title` and `passage.text` (MCQ); none for a lesson. Never a title, a hint, an editorial, an
  explanation, a shortcut or a revision card: the language gate reads those in every translation. Never a list
  (`hints`, `options`), a whole object (`statement_rules`), or a field the item has no text at. The schema (gate 1)
  refuses a name the type does not list; gate 2 refuses a field the item has no text at.
- A kept field is left out of the translation (L3 does not ask for it), or is the item's text exactly, byte for
  byte: any other text there is an error, because **Learn shows the item's own text for it** in that language (P19,
  P21) and never the copy. So a line such as "this statement is in English on purpose" goes in a field Learn shows
  in the learner's language (a hint, the editorial), not on top of the kept field. A kept field is not held to the
  not-translated rule (L8), and is not read as the translation's language (L10, L11, and the word count of the
  report's `languages:` line, which names the kept fields).
- Every other field is translated as usual: `keep_base` excuses only the fields it names. The validator prints the
  kept fields under the item as a `note:` line.
- Use it only where the curriculum asks for the base language on purpose; never to skip a translation.
- The launch content uses none (owner, 1 Dec 2026: every chapter in simple English and Hinglish). The
  English-statement problems of `reading-cp-statements` translate their statement, formats and constraints, and keep
  only the statement's task line in English, as a `>` quote inside the Hinglish statement; the Hinglish line after it
  repeats no number or `code`, so both languages keep the same numbers and `code` (L5).

**What gate 2 checks** (P03; report gate `language`, plan D16, unless the row names another; the validator runs the
same code, `content-text.ts`):

| Rule | What fails | Error or warning |
|---|---|---|
| L1 | A Learn item without every language it needs: `REQUIRED_TEXT_LANGUAGES` (empty until P43), the manifest's `languages`, and the live version's: "translations.hi-Latn missing: this bundle's manifest asks for en and hi-Latn". A later version of a live item may miss a language the live version lacked, with a warning, while its base text changes by less than 20% (F1-A2; the upload only, the validator cannot see the site). An item in one language while nothing asks for the other: "only English: Learn shows English to every learner" | error; the one-language note and F1-A2's small change a warning; project, system-design: a warning ("not on Learn: language not required") |
| L2 | A translation in the item's own language: "the item is written in en already" | error |
| L3 | A text key the item has (not empty) missing from a translation, unless `keep_base` names it; a key the item lacks; a list entry with no match key, a match key twice, or no entry in the item with that key; a list matched by position with another count; a non-text value that differs ("only text is translated"); a `keep_base` entry that is not a field its type may keep (the schema refuses it first), or names a field the item has no text at; a kept field whose text is not the item's, byte for byte | error |
| L4 | Fenced code blocks not the item's, byte for byte; other `[[…]]` markers or `{{placeholders}}`; another number of `##` or `###` headings, `> **Note:**` callouts or tables. A DSA or SQL editorial in a translation is checked as an editorial in that language: its own `##` headings, Notes, "Why this example?" (Hinglish: "Kyun ye example?"), `[[code-tabs]]`, visual markers, time complexity ("samay" in Hinglish), step 2's `###` headings (§4); an aptitude explanation its own `###` headings (§6) | error |
| L5 | Other numbers, other inline `code` spans (code is never translated, inside backticks too) or other web addresses | error in `statement`, `input_format`, `output_format`, `constraints`, `statement_rules`, `hints`, `stem`, `options` and `quiz`; a warning elsewhere |
| L6 | A field of 8 words or more with under half the item's words: "it looks cut short"; a field of 20 words or more outside 75%–160% of them | cut short an error; outside the range a warning |
| L7 | Each language's length targets: an editorial below 85% of `editorial_length.target_words` (a `standard` L0 editorial: of 800; a `long` DSA editorial: of at least its level's target, §4); a lesson under 800 words in a language | error (under the target a warning) |
| L8 | Prose (the words outside code, 12 word 3-grams or more) at 85% or more the same as the item's: "not translated", in every field, formats and constraints too; not a field `keep_base` names | error |
| L9 | Devanagari letters in `hi-Latn` text, a translation's or a Hinglish item's own, a visual's captions too: "Hinglish is written in Latin script" | error |
| L10 | Hinglish prose (40 words or more, formats and constraints left out) with under 8% common Hindi words (hai, ka, ki, ke, ko, se, aur…) | warning |
| L11 | English prose with 3% or more Hindi words; a field whose sentences average over 20 words; hard words (utilize, facilitate, commence…: say use, help, start) | warning |
| L12 | Banned phrases and other problem sites, in every language (§2d) | error (gate `rules`) |
| L13 | A `$file` named for the other language (§2e) | warning |
| L14 | The duplicate check (gate 11) in each language: each language's title and statement, stem or lesson body against the bundle and the site's items in every language, never the item's own | 0.85 and over an error, 0.6 and over a warning (gate `duplicate`) |
| L15 | A Markdown link to a host not on `LINK_HOSTS`, in any language, a visual's data and a track's description included; a line that shows as plain text on Learn's page where a code block or heading was meant (§2d) | error |
| — | A glossary term twice in one item (case ignored) | error |
| — | A track translation in the tracks' own language; a track translation with another number of module or stage titles, or a checkpoint the track has not | error (gate `manifest`) |

The report of a bilingual Learn item has the warning `languages: en 2400 words, hi-Latn 2550 words`: each
language's words, the fields a translation keeps in the item's language named after it. The server's own required
languages (`REQUIRED_TEXT_LANGUAGES`) stay empty until P43; until then a bundle asks for its languages through
`manifest.languages`.

**Publishing.** An item with translations publishes (launch preview, 30 Nov 2026: `V11_PUBLISH_READY.translations` is
on); Learn shows its base language, and the translation is kept with the item until the Hinglish slices show it
(P19, the reading switch P24).

### 2i. Pictures (v1.1)

Design: [F3-media.md](../learn/launch/F3-media.md) §3.2–§3.3. Checks: `packages/api/src/content-media-refs.ts`.

**When.** Only when words, a table or a dry run cannot do the job: a figure series, a chart an aptitude question reads,
a shape. A step-by-step trace is a dry-run visual (§4), never a picture. No words inside a picture: words go in its
`caption`, which is translated. Our own drawings or exports only: no screenshots of other sites, books or apps, no
real company logos. A light background. The `alt` says what the question needs from the picture ("four squares in a
row; the dot moves one corner clockwise each time"), never the answer.

**Format.**

- **`media[]`** (dsa-problem, sql-problem, mcq, lesson; at most 20 per item, each `key` once): `{key, file | media,
  alt, caption?, brief?}`. `key` is `^[a-z0-9-]{1,40}$`. `file` is a PNG, JPEG, WebP or GIF in the bundle, relative to
  the item's JSON file (like `$file`; no leading `/`, no `..`); `media` is a picture already in the site's library, by
  its 64-hex reference; one of the two, never both. `alt` 15–300 characters; `caption` 2–300, inline Markdown only;
  `brief` (up to 1,000 characters) tells the illustrator what to draw and is never shown to learners.
- **`[[img:<key>]]`** puts the picture in any Markdown text of the item (statement, formats, hints, editorial, a
  sample's explanation; SQL stem and editorial; MCQ stem, passage, each option, explanation, shortcut; lesson section
  bodies, answers, quiz, hands-on task). Alone in its paragraph it is a figure; inside text (an option, a table cell)
  it is an inline picture. An option that is only `[[img:opt-b]]` is a picture option.
- **MCQ `images[]`** (at most 4): the figures under the stem, `{file | media, alt}`, stored as `question.images` so the
  exam app and the console preview keep working. A picture inside an option or the stem goes in `media`.
- **Translations** mirror `media[]` by `key` (`alt`, `caption`) and `images[]` by `file` or `media` (`alt`).
- **Hash:** a picture file's own SHA-256 is part of the item's hash (§2a).

**What the checks do now.** Gate 2: every `[[img:key]]` outside code names a key of the item's `media` ("names no
picture in media"), and a key twice is an error. Any MCQ `images[]` entry fails gate 2: the upload cannot store a
bundle's pictures yet ("images: pictures in an upload are not taken yet", `MCQ_IMAGES_PASS`, until P18). Publishing
refuses an item with `media`, or an MCQ whose `images` come from the library (`needs_platform`, until P20b, milestone
M2b). So the launch content uses no pictures yet: a lane writes the picture it needs, in words, under "Pictures
needed" in its `LOG.md`, for the picture slices (P18–P23) to make.

**Designed, not in the gate yet (P05, gate `media`, at intake)**: the file is in the bundle and is a PNG, JPEG, WebP
or GIF by its bytes (not SVG, HTML or PDF); at most **5 MB** a picture, **300** pictures and **18 MiB** of picture
bytes a bundle (more go through the console's media library); each side 16–8000 px, at most 24 megapixels, not longer
than 6:1; not animated; alt in every required language, not the file name, without `[[`, `](`, URLs or backticks; a
`media` entry no marker uses is a warning; a library reference that the library does not have is an error.

### 2j. Search fields, `seo` (3 Dec 2026)

Tracker 142w (owner decision 10: every topic "SEO optimised"). Schema: `common.schema.json#/$defs/seo`, on the four
Learn types (DSA, SQL, MCQ, lesson). Checks: gate 1 (the schema) and gate 2 (`checkSeo` in `content-rules.ts`).

```json
"seo": {
  "title": "If-else practice: decision tables in C++ and Java",
  "description": "Revise if-else with a decision table: check 0, equal values and every boundary, then solve 15 mixed problems in C++ and Java.",
  "keywords": ["if else practice", "decision table", "boundary testing", "c++ conditions", "java if else"]
}
```

- **English only**, plain text: the page is found in English. Never in `translations` (a schema error there). Gate 2
  refuses Devanagari, Markdown (`**`, backticks, `](`), `[[markers]]`, HTML and links ("plain text only"); a field
  with 2 or more common Hindi words is a warning ("reads as Hinglish").
- `title` 10–60 characters: what a search result shows. `description` 120–155 characters: one or two plain sentences
  saying what the learner gets. `keywords` 4–8 phrases, one phrase each (no commas), none twice in any case.
- The `slug` is the page's address. It never changes, so a better title goes in `seo.title`, never in a new slug.
- **Optional now**, required from P43 (the launch rules). Kept with the item until the store and the page take it
  (migration 0090 and the learner API, tracker 142w); a change to `seo` is new content, so it needs a version + 1
  (§2a).
- Staging pages are not indexed (`noindex`); prerendering and the sitemap come with production.

## 3. Bundle

Two shapes, the same content:

1. **One JSON file**: `{"schema": "parikshaa.content/bundle@1", "manifest": {...}, "items": [...]}`, all inline.
2. **A folder or a ZIP of it**: `manifest.json` at the root holds `{"schema": "parikshaa.content/bundle@1",
   "manifest": {...}}`. Every other `*.json` below it whose top level has a `schema` starting `parikshaa.content/` is
   an item. Items may use `$file`. Pictures sit in the folder too, named by `media[].file` or `images[].file`
   relative to the item's JSON file. A ZIP is refused whole for a path outside its folder (`..`, a leading `/`), two
   files of one name, a file name with a control or text-direction character, or two `manifest.json` at one level;
   hidden files and `__MACOSX` are skipped. Size limits are in §13.

The **manifest** ([bundle.schema.json](schema/bundle.schema.json)): `bundle_id` (stable batch name), `version`,
`title`, `author`, `created_on`, `generated_with`, `licence` (`owner`, `terms`), `originality` (`statement`, `checks`),
`tracks`, `notes`; v1.1 adds `languages`, `text_language` (§2h) and, on each track, `stages`, `checkpoints` and
`translations`.

A **track** is `{slug, title, description, modules, free_modules?, stages?, checkpoints?, translations?}`: `modules`
are the module titles in order; `free_modules` (0–60) how many of the first are free (kept for the placement rule;
Learn's lock uses the site's Plus setting until P38).

- **`stages`** (v1.1, plan D20; at most 20): `[{title, modules: [names]}]`, in order, each title once. A module is
  named as this manifest's track names it (its title or a translated title) or, for a curriculum track
  ([curriculum/](curriculum/): `dsa-cp`), as the curriculum names it (its English title `title_en`, its Hinglish
  title or its slug), so a stage bundle can name modules another stage's bundle brings. A module is in one stage at
  most, once. Kept with the upload's manifest until stages show on Learn (P38).
- **`checkpoints`** (v1.1, plan D20; at most 60 a track): timed tests after a module, `{id, title, after_module,
  minutes, pass_percent, sets, kind?}`. `id` is a slug, once in the manifest (the schema asks for once in the organisation);
  `after_module` names a module as a stage does; `minutes` 5–600; `pass_percent` 1–100; `sets` has 1–10 sets of 1–60
  problem or MCQ slugs: `sets[0]` is the first try and each later set a retake, so a slug is in one set only; with one
  set a new try has the same problems, and Learn says so. `kind` is `test` (left out: the same) or `contest`: a practice
  contest, with one set, on Learn's Contests page by the stage of its module, open at any time, no part of that stage's
  tests (`prep_checkpoints.kind`, migration 0119; an id `contest-team-…` is a team's). Every
  slug is a problem or MCQ of this bundle or one uploaded to the site already: the upload refuses the bundle
  otherwise; the offline validator, which cannot see the site, warns. A checkpoint's questions are `reserved: true`
  (§4, §6). Publishing writes each test to the site (`prep_checkpoints`) once its track and every problem of its sets
  are live and reserved, over the one with its `id` (a second import changes only what changed); one that lacks any is
  left out whole, with a warning in the publish answer and the import's report (its earlier version then stays, unless
  a problem of that lost its flag: such a test cannot be started until each is reserved again). A manifest with
  `checkpoints` (an empty list too) has all the tests of its own `modules`: one the site has there that it does not
  name is closed (reported; its attempts and results stay), another module's never. Leave the field out to say nothing
  of tests. An older upload published late does not write over a newer one's tests. Learners take it as a stage test
  (§12).

One bundle should hold one batch of one type (20–50 items): small enough to review in a sitting, large enough to be
worth an upload. The DSA + CP curriculum is the exception: one bundle per stage, lessons and problems together
([curriculum/FACTORY.md](curriculum/FACTORY.md) §2).

**How large an item may be** (`packages/api/src/content-limits.ts`, asked before anything else reads it): 100,000 values,
40 deep; 100,000 characters in one text and 1,000,000 in all its texts together; a table of 20,000 cells. An item over
one fails with "limits" and is not read further. A bundle's `$file` fields together fill at most 60 million characters.
Our largest item has 11,301 values and its longest text 21,000 characters (1 Jan 2027). `[[code-tabs]]` and each
`[[visual:<id>]]` stand once in an editorial. Learn draws a table up to 40 columns and 1,000 rows.

## 4. DSA problem (`dsa-problem@1`)

A whole program reads standard input and writes standard output (the owner's v1 format: a function stub plus an
input/output harness in the starter). PROBLEM-STANDARD package v2 in JSON.

| Field | What | Rule |
|---|---|---|
| `statement` | Our story and the task | No example block: samples come from the `samples` group |
| `input_format`, `output_format`, `constraints` | Markdown | Every variable's bounds; the output for "no answer" and for an empty result |
| `constraints_structured` | `{name, type, min, max}` per variable | The validator's constraint gate; `int64` where a value passes 2^31 |
| `statement_rules` | `case`, `ties`, `no_answer`, `multiple_answers`, `output_when_empty`, `floating` | Each also said in the statement |
| `languages` | `c, cpp, java, python, javascript` | All five |
| `starters` | Per language | Function stub + fast I/O (C++ `ios::sync_with_stdio(false)`, Java `BufferedReader`/`StreamTokenizer`, never `Scanner`), right integer width; must compile and must **not** pass. Java: put the input helper class (`In`) between a line `// fold:start In` and a line `// fold:end`, so the editor folds it away (P46, DSA-CP §16 #16; until then the two lines are plain comments) |
| `solutions` | `{role, lang, src, expect?, why?}` | A `reference` in every language; one `brute` (any language, usually Python); at least two `wrong` with `expect` (`WA`, `TLE`, `RE`, `MLE`, `FAIL`) and `why` |
| `generators` | Python 3, reads one line of space-separated args, prints one input | Deterministic (seed from args); no files, no network |
| `validator` | Optional Python 3: input on stdin, exit 0 if valid | Gate 3. Without it the test inputs are not checked against the constraints, and the report warns |
| `test_plan` | Groups (below), each `hidden`, with literal `tests` and/or `gen` + `args` | Literal tests small (over 2 KB is a warning); big ones from generators |
| `checker` | `exact` (default), `tokens`, `numbers` (tolerance), `unordered`, `custom` (Python) | |
| `limits` | `time_ms` per language, `memory_mb` | Python about 3× C++; Java about 2×. A reference over 25% (C, C++) or 50% (others) of its limit on its slowest test is a warning |
| `hints` | 3 rungs, no code | `hints[0]` is the static rung 1 |
| `approaches` | `brute`, `better` (if any), `optimal`: `time`, `space`, `summary` | The editorial's tabs |
| `editorial`, `editorial_length` | 4-step editorial (below) | `form` `long` or `standard`, `target_words` |
| `visuals` | `dry-run` frames, arrays, grids | Each with `alt`; at least one `dry-run`, and the editorial shows one with `[[visual:<id>]]`. The traced dry run (`data.schema: "parikshaa.visual/trace@1"`, the references marked with `# viz:` / `// viz:`) is specified with its gate in P04 |
| `revision_card`, `related` | Card text; 2+ of our own slugs | Never another site's link |
| `expected_from` (v1.1) | `python` (default) or `cpp` | `cpp` for an L3/L4 problem whose Python reference cannot finish the large tests in time. The Python reference stays required. Accepted and kept, not used yet: until the time-limit slice (P35g) the Python reference makes every expected output, and the report says so |
| `reserved` (v1.1) | `true` keeps the problem out of practice lists, for a checkpoint's sets (§3) | Published hidden (P44): learners meet it in a stage test alone. No `placement`; its `related` slugs send a learner who fails it back to their chapters |
| `glossary` (v1.1) | `[{term, meaning}]`, at most 30 | Words a learner may not know yet, the meaning in the item's language (term 1–60 characters, meaning 3–400), each term once; for the statement's glossary toggle (P46); kept with the item until then |
| `media`, `translations` (v1.1) | Pictures (§2i), the other language (§2h) | |
| `check` (v1.2) | `{stem, options, correct, explanation}`: exactly 4 distinct options, `correct` 0–3 | "Now your turn": predict the output. Shown without its answer; the answer and explanation after the learner picks; never during a contest |
| `doubts` (v1.2) | `[{q, a}]`, at most 20 (q 5–500 characters, a up to 4,000) | Shown always: it gives nothing away |
| `follow_ups` (v1.2) | `[{q, a?}]`, at most 20 | Interview follow-ups: questions always, answers once the editorial is open |
| `facts` (v1.2) | 1–10 strings, 10–600 characters | Short true facts; never a hint |
| `video_url` (v1.2) | `https://…`, at most 500 characters | A solution video, once the editorial is open; inside Learn only from the allowed hosts |

**Test groups** (PROBLEM-STANDARD §4a), each `{"group", "hidden", "tests"?, "gen"?, "args"?}`:

| Group | Must have | Brute held to it |
|---|---|---|
| `samples` (`hidden: false`) | 2–3, with `explanation` | yes |
| `minimal` | 2 | yes |
| `boundary` | 2 per variable (min and max) | no |
| `edge` | 5 (type checklist §4b) | yes |
| `random_small` | 10 (L0: 5), from a generator | yes |
| `random_large` | 3 | no |
| `anti` | 1 per wrong solution whose `expect` is `TLE`, and the overflow case | no |
| `output_edge` | when it applies (0, -1, empty, 64-bit) | yes |

Totals at least L0 15 · L1 20 · L2 30 · L3 40 · L4 50, and at most 400. A group may set `"brute": false` (or true) to
change the default. Expected outputs come from the Python reference (it is required); every other reference, in
every language, must then pass every test on the runner, so the five agree. The curriculum's lanes name their tests
`basic`, `edge`, `corner`, `hard`, `long`; those are mapped onto these groups ([curriculum/FACTORY.md](curriculum/FACTORY.md)
§3), and the JSON carries only the names above.

**Runner limits** (packages/runner): a test's input and expected output at most **1 MiB each until P37** (large tests
by hash from storage; the gate says "test x is 2.3 MiB; the runner takes at most 1 MiB until P37"); a source at most
256 KB; time limit at most 10 s. Pick the maximum constraints so the largest test fits (for example `n ≤ 10^5` with
values up to `10^6`, not `2·10^5` values up to `10^9`). A run whose output and error output together pass 1 MiB is an
output-limit verdict, so the lanes keep each test under 900 KB.

**Editorial** (EDITORIAL-STYLE §1–§3, §6). Markdown with these `##` headings, in this order:

1. `## Problem` (statement in bold, one example with why)
2. `## Understand The Problem` (Q&A on input and output, signature first)
3. `## Coming Up With The Solution` (3–4 examples each with "Why this example?", the chosen example, observations,
   index-0 walk, complexity boxes, the brute → better → optimal journey with `### Brute force`, `### Better`
   (when there is one) and `### Optimal` sub-headings, wrong turns shown, pseudocode)
4. `## Writing The Solution` (sanity checks, then `[[code-tabs]]`)
5. `## Testing / Reflection` (dry run with `[[visual:...]]`, time and space, 3+ observations, related problems,
   common mistakes, interview follow-ups, last line bold)

In Hinglish (`hi-Latn`, as the base or in `translations`) the headings are `## Samasya`, `## Samasya samjho`,
`## Hal tak pahuncho`, `## Code likho`, `## Jaancho aur seekho`, and "Why this example?" is "Kyun ye example?". Notes:
at least three `> **Note:**` callouts in a `long` editorial, at least one in a `standard` one (and as many "Why this
example?"). Length: `editorial_length.form` is `long` or `standard` and `target_words` the owner's target
([INSTRUCTIONS.md](INSTRUCTIONS.md) §4); the gate fails below 85% of it, in each language, words counted outside code
blocks (`editorialTarget` in `content-rules.ts`).

**Long editorials by level** (owner decision 11, 3 Dec 2026; tracker 142w). Every new or rewritten DSA editorial is
`form: "long"`, with `target_words` set to its level's target:

| Level | `target_words` | The gate fails below (85%) |
|---|---|---|
| L0 | 3,000 | 2,550 |
| L1 | 5,500 | 4,675 |
| L2 | 9,500 | 8,075 |
| L3, L4 | 11,000 | 9,350 |

The gate holds a long DSA editorial to the higher of its own `target_words` and its level's
(`LONG_EDITORIAL_WORDS`), in English and in Hinglish alike; a `target_words` under the level's is a warning ("write
9500"). The length comes from depth, never filler (EDITORIAL-STYLE §6): more examples worked in full, wrong turns with
the wrong output they give, a proof sketch, solved variants. `scripts/content-editorial-depth.mjs` reads every long
editorial for these before it goes in (§11). The 1,672 launch editorials are `standard` (L0 1,000, L1 2,500, L2 3,500,
L3 5,000 words) and stay live until their long version replaces them; their gate is unchanged.

**L0** (P03, DSA-CP §5d, §16 #15; `L0_EDITORIAL_HEADING` and `L0_EDITORIAL_WORDS` in `content-rules.ts`): an L0
editorial may take a shorter shape (EDITORIAL-STYLE §2a): step 2 has one approach, the optimal one, under
`### Direct approach` in English and `### Seedha tareeka` in Hinglish (a heading that starts with these words), in
place of `### Brute force` → `### Optimal`. A `standard` L0 editorial needs only 800 words (the gate holds it to 85% of
the lower of 800 and `target_words`); a `long` one is held to the L0 long target, 3,000. The full shape above is still
taken at L0. The rules then ask only for an `optimal` entry in
`approaches`, but the schema still wants at least 2 entries (`minItems: 2`), so an L0 item keeps a short `brute`
summary there too.

**Stored as** a `practice_problems` row: `question` = `{kind: "code", stem, language: "python", languages, starters,
inputFormat, outputFormat, constraints, tests, checker, limits: {timeMs, memoryMb}}`; tests are materialised from
the test plan (`id` = `<group>-<n>`, weight 1, `explanation` on samples); `editorial` with `[[code-tabs]]` replaced by
the references; `hint` = `hints[0]`; `tags` = topics + patterns + extra (an ML or web problem's without its patterns, which name the trick: only staff see them); `published: false` until a reviewer
publishes.

## 5. SQL problem (`sql-problem@1`)

SQLite 3 (the runner's). A test is `schema_sql` followed by one dataset's `rows_sql`; the expected output is the
reference query's rows: one row to a line, columns separated by a tab, `NULL` for null.

| Field | Rule |
|---|---|
| `stem` | The task, each table (columns, types, keys), and the exact result columns and order |
| `schema_sql` | `CREATE TABLE` statements, the same for every dataset |
| `datasets` | 6+; `purpose` one of `sample, empty, null, ties, duplicates, fewer-rows, many-rows, edge, random`; must cover `sample`, `empty`, `null` (when a column is nullable), `ties` (when order or ranking matters), `many-rows`; `rows_sql` literal or `gen` (Python printing INSERTs) |
| `order_matters` | `true` only with a full tie-break in the stated order; `false` → checker `unordered` |
| `reference`, `alternatives` | Every one gives the same rows on every dataset |
| `wrong` | 2+ plausible wrong queries with `why`; each fails at least one dataset |
| `starter`, `hints`, `approaches`, `editorial`, `editorial_length` | As DSA, shorter (`standard`) |
| `media`, `translations` (v1.1) | Pictures (§2i), the other language (§2h): the schema, datasets and queries are never translated |
| `check`, `doubts`, `follow_ups`, `facts`, `video_url` (v1.2) | As DSA (§4) |

No `RIGHT JOIN`/`FULL JOIN` (older SQLite), no vendor functions SQLite lacks (`DATEDIFF`, `IFNULL` is fine, `ISNULL`
is not). Dates as ISO text (`'2026-11-17'`) and SQLite's `date()`/`julianday()`. A dataset's rows, like a DSA test,
stay within the runner's 1 MiB until P37.

## 6. MCQ / numeric (`mcq@1`)

Aptitude (quant, logical, verbal), CS quizzes (CN, OS, DBMS, OOP, LLD), language output-predict, design concepts.

| Field | Rule |
|---|---|
| `kind` | `mcq` (4–5 `options`, `correct` index) or `numeric` (`answer`, `tolerance`, `unit`) |
| `section`, `topic` | e.g. `aptitude-quant` / `time-and-work` |
| `stem`, `passage` | Passage for reading comprehension or data sets several questions share (same `id`) |
| `explanation` | EDITORIAL-STYLE §5 aptitude: `### Understand`, `### Plan`, `### Solve`, `### Check` (why each wrong option is wrong); in Hinglish `### Samjho`, `### Plan`, `### Hal`, `### Jaancho` (checked on the base language today) |
| `distractors` | For each wrong option, the mistake that leads to it |
| `solver` | Python 3: reads a JSON object of parameter values (`{}` without variants), prints `{"answer": ..., "values": {...}}`: `values` are derived numbers that the stem, options or explanation show as `{{name}}` (so a variant's options and worked solution are its own). **Required for quant and for logical items that can be computed** (LEARN-V2 §3a: every quant item has a solver); the gate holds the key to it |
| `time_target_sec` | What a prepared learner needs |
| `images` | `{file \| media, alt}`, at most 4: the figures under the stem (§2i). Any `images` entry fails gate 2 until the upload stores pictures (P18) |
| `media` (v1.1) | Pictures in the stem, the options or the explanation, named by `[[img:<key>]]` (§2i) |
| `reserved` (v1.1) | `true` keeps the question out of practice lists, for a checkpoint's sets: published hidden, for a stage test alone (P44) |
| `glossary`, `translations` (v1.1) | As DSA (§4); the other language (§2h) |

The explanation opens after a right answer or three wrong ones (Faisle, K2-8).

## 7. Lesson (`lesson@1`)

CN, OS, DBMS, LLD, OOD tracks, the C, C++, Python, Java, JavaScript courses and the DSA + CP curriculum
(CONTENT-CATALOG §3b, EDITORIAL-STYLE §5: why → concept with a diagram → example → misconception → interview
questions → quiz → revision card).

| Field | Rule |
|---|---|
| `course` | `cn, os, dbms, lld, ood, lang-c, lang-cpp, lang-python, lang-java, lang-javascript, sql, hld`, and (v1.1) `dsa`: the DSA + CP curriculum ([curriculum/DSA-CP.md](curriculum/DSA-CP.md)), whose lessons may teach without runnable code or a hands-on task (S0's first chapters) |
| `est_minutes`, `outcomes`, `prerequisites`, `next` | 8–15 minutes, 1,200–2,500 words of body (below 800 fails, below 1,200 is a warning); a `dsa` lesson of S0–S5 about 2,500 (§7a) |
| `sections` | In order, `kind` one of `why, concept, example, misconception, interview, summary, note`; must include `why` (first), `concept`, `misconception`, `interview` (with 2+ `qa`), `summary`; 5–20 sections |
| `sections[].code` | `{lang, src, runnable, stdin?, expected_output?}`, at most 6 a section; every block with `expected_output` is run on the runner and must print exactly that. Language lessons (`lang-*`): at least one runnable example, every example runs. On Learn (lane 3D, 8 Dec 2026) a whole program gets a **Run** (a side tab with the editor, an input box and what it printed): C and C++ with a `main`, Java with `class Main` and its `main`, Python and JavaScript as they are; a fragment gets none. Its `stdin` is published after the code (and its caption) as an "Input:" block, before the "Output:" one, and starts the Run's input box |
| `sections[].visual` | Diagrams (`mermaid`, `table`, `timeline`, ...) and dry runs, with `alt` (15+ characters) |
| `quiz` | 3–10 inline MCQs with explanations |
| `hands_on` | "Khud karo", at most 3: `{id, title, task, lang, starter, solution, tests, checker?}`; solution passes, starter compiles and fails; visible and hidden tests (3 at least). Required for language lessons (`lang-*`) |
| `hands_on[].tests[].group` (v1.1) | `samples`, `minimal`, `boundary`, `edge` or `random`: what the test is for. Gate 2 (P03, `handsOnShortfall` in `content-rules.ts`): a task has at least 8 tests, at least 2 in each of `samples`, `minimal`, `boundary`, `edge`, and at least one hidden; the report names what is missing ("samples 1/2", "no hidden test"). A warning now; an error once the samples are rewritten (P07 turns on `HANDS_ON_TESTS_REQUIRED`) |
| `revision_card` | Front and back |
| `glossary`, `media`, `translations` (v1.1) | As DSA (§4), pictures (§2i), the other language (§2h) |

A lesson's code input and expected output, and each hands-on test's input and expected output, stay within the
runner's 1 MiB (checked in every gate mode, since nothing has to run to see it). A premium lesson is refused at
publish until P40 (§2b).

**Stored as** a `prep_lessons` row (`body` = the sections rendered to Markdown: `## heading`, body, fenced code,
visual alt text, Q&A as `**Q:**`/`**A:**`), quiz items as `practice_problems` (kind `mcq`, slug
`<lesson>-q<n>`) linked through `prep_lesson_quiz`, and hands-on tasks as `practice_problems` (kind `code`, slug
`<lesson>-<id>`) placed after the lesson in its module.

### 7a. A lesson from a writer: the writer kit (3 Dec 2026)

Owner decision 11 (tracker 142w): the DSA + CP curriculum's lessons are written by the owner's writers, in English,
in Markdown: [WRITER-GUIDE.md](WRITER-GUIDE.md) for the writer, [templates/](templates/) to copy, one brief per chapter
in [briefs/](briefs/) (`node scripts/content-briefs.mjs --chapter <slug>`; `--check` says when the data moved on). The
converter (`scripts/content-from-docs.mjs`, tracker 142w) makes the `lesson@1` item from the folder, and intake
(`scripts/content-intake.mjs`) takes it into `content/launch` through the gates: [INTAKE.md](INTAKE.md). The Hinglish
(`translations["hi-Latn"]`) comes as the same files with their words in Hinglish, `lesson.hg.md` and `quiz.hg.md`,
matched part by part; `seo` as front matter in `lesson.md`. The folder and what each part becomes:

| In the writer's folder | In the item |
|---|---|
| `<chapter>/lesson.md` front matter `slug`, `title`, `stage`, `chapter` | `slug` (= the chapter's slug), `title`; `stage` and `chapter` name the place: `placement`, `course: dsa`, `prerequisites`, `next`, `tags`, `difficulty` come from the curriculum and the lesson there now |
| front matter `outcomes` (each finishes "the learner can ...") | `outcomes`, each as "can ..." |
| front matter `seo_title`, `seo_description`, `seo_keywords` (English, `lesson.md` only); `author` | `seo` (§2j); `authoring.author` |
| `## [kind] Heading` | a section: `kind`, `heading`; the text up to the next such line is its `body` (`###` inside it stays) |
| `**Q:**` / `**A:**` paragraphs (or `**Q**:`; the colon is needed) in the `[interview]` section | that section's `qa` (2 or more), out of the body; the line before them is the section's body (the converter refuses an interview with no line of its own). In another section such a paragraph stays as text, with a warning |
| `**Card front:**` / `**Card back:**` at the end of `[summary]` | `revision_card` (`front`, `back`), out of the body |
| ` ```cpp run `, ` ```java run `, then ` ```input ` and ` ```output ` | an entry of the section's `code`, in the order written (`runnable: true`, `stdin`, `expected_output`; `caption`: the `###` heading above it and the language, "Example 2: the courier charge, C++"), checked by gate 8; taken out of the body, so it is not shown twice. At most 6 a section (3 programs in C++ and Java, schema); the converter refuses a 7th |
| `> [!STEPS]`, a sentence, then a slides table (the rules below) | the section's `visual`: a `dry-run` (`frames@1`); the sentence is its `alt`, each row a frame. Taken out of the body with no marker: Learn draws it at the end of the section, after the text and the code (`lessonBody`). One a section (the schema has one `visual`); the converter refuses a second |
| `> [!STEPS]` with a numbered list `**Title**: text` | step cards, as they are (§2d) |
| `![alt](images/x.webp "caption")` alone in a paragraph | a `media` entry (`key` from the file name, `file`, `alt`, `caption`) and `[[img:<key>]]` in its place (§2i) |
| `images/*.webp`, `*.png` | the bundle's picture files: WebP or PNG, at least 1600 px wide, at most 2 MB, never SVG |
| `quiz.md`: `## 1. stem`, 4 options as `- [ ]` / `- [x]`, then `**Why:** ...` | `quiz` (`stem`, `options`, `correct` from the `[x]`, `explanation`) |
| `<!-- keep visual -->` in a section | the visual the lesson shows there now, kept as it is; a slides table with the same steps and values as a dry run the lesson has keeps that dry run's marks, pointers and `check` (INTAKE.md §2a). A visual with more than a slides table shows that neither keeps is refused ("it would be lost") |
| `<!-- ... -->` | removed; Windows line ends (`\r\n`) are read as `\n` |
| `lesson.hg.md`, `quiz.hg.md` | `translations["hi-Latn"]`: headings, bodies, code captions, the slides' sentence and captions, Q/A, quiz, card, pictures' alt and caption; the programs, input, output, slides values and pictures must be the English ones |

` ```cpp run ` is the writer's mark only: in an item's text a fence with more than a language name after it is a
stray line (§2d, L15).

**Where code and slides show on a lesson's page (now).** The publish (`lessonBody` in `content-publish.ts`) writes a
section as its heading, its body, then each `code` entry in order (the fence, its caption, "Output:" and what it
prints), then its `visual`, then its questions. So on the page a section's programs come after all its text, and a
C++ and Java pair is two boxes one after the other, not code tabs (the renderer makes tabs only of fences next to each
other). The caption is what ties a program to its example; the writer kit says so (WRITER-GUIDE §7). Programs in
place, and a pair as tabs, need `lessonBody` to change (a pair's two fences together, then one "Output:"; or a marker
in the body): a coordinator need for the publish lane (1A/3A), not yet done.

**The slides table** (WRITER-GUIDE §6; `parseSlidesTable` in `scripts/content-briefs.mjs` is the reader the converter
follows; every dry run of the S0–S5 lessons, 112, goes through `slidesTable` and back with its values unchanged, a
test):

- Columns: `Step`, `What happens`, then any of `Variables`, `Array`, `Stack`, `Queue`, `Grid`, `Output`, one per
  layer. A kind used twice is named: `Array: seen`, `Array: count` (the name becomes the layer's `label`). Any other
  column is an error.
- `Step` becomes the frame's `step`; `What happens` its `caption`. An empty cell: the frame does not show that layer.
- `Variables`: `name = value` pairs separated by `; ` (`weight = 1100; extra = 600`); the name is what comes before
  the first ` = `, so a value may hold `=` and commas (`move = hi = 4`, `a = (1, 2)`).
- `Array`, `Stack`, `Queue`: a list in square brackets, `[5, *3*, 5]`. Cells are separated by the commas outside
  brackets, parentheses and quotes, so `[main, sumSq(3, 4)]` has 2 cells; the cells in stars are the ones looked at
  (`active`, one or more); a stack is bottom to top, a queue front first.
- `Grid`: one list per row, rows separated by `<br>`: `[1, 4, 2]<br>[3, *0*, 5]`; the cell in stars is `active`, the
  cells in `_` are on the `path` (`[_1_, _2_, *_3_*]`); the path comes back in reading order.
- `Output`: everything printed so far, lines separated by `<br>`.
- A value the separators would change (a cell that is a comma, a bracket, a space or empty; a line or value with
  spaces at its ends; a value holding `; `) is written in backticks: `` [`,`, ` `, x] ``, `` `  *` ``. A `|` in a cell
  is `\|`.
- What a table cannot show (cells marked done, pale cells, compared cells, named pointers) is not in the writer's
  format: the brief says when the walk on the page has them, and the step's sentence says it.

## 8. Project (`project@1`)

**Learn's Projects are `project@2`: [PROJECT.md](PROJECT.md).** What follows is the older form: it still passes the validator (`content/samples/projects`), and Learn shows none of them.

A small program in one language, built over milestones, graded by hidden tests plus a rubric. Tests drive the program
through standard input: a **driver** file reads commands and calls the learner's classes or functions, and prints
results; each test is a command script and the exact output.

| Field | Rule |
|---|---|
| `files` | The starter tree; `editable: false` for the driver and data |
| `solution_files` | Replacements by path that pass every test (never shown) |
| `bundle_order` | Order the files are joined into the runner's one file; the driver (with `main`) last |
| `tests` | 8+ `io_test`s, `milestone` on each; the starter must fail at least one, the solution pass all |
| `milestones` | 2–8 steps, each with instructions and hints |
| `rubric` | Weights sum to 100; `checked_by` `tests`, `review` or `ai-feedback` (advice only, at most 20) |

**Bundling rules** (the runner runs one file today; the importer and the validator join files like this):

| Language | How files are joined |
|---|---|
| Python | Each non-entry file becomes a module (`sys.modules[name]`, executed in `bundle_order`), so `import cart` and `from cart import Cart` work; the entry runs as `__main__` |
| JavaScript | Each file is wrapped as a CommonJS module; `require("./cart")` resolves to it; the entry runs last |
| Java | No `package` lines. Only `Main` is `public`; other top-level types are package-private. Imports are hoisted and de-duplicated; files are joined in order into `Main.java` |
| C / C++ | Local headers use include guards or `#pragma once`; `#include "x.h"` lines of project files are dropped and files are joined in order (headers first, then sources, then the driver) |

## 9. System design (`system-design@1`)

`mode: "hld"` or `"lld"`. Both: `scenario`, `clarifying_questions` (4+, with answers), `requirements` (functional,
non-functional with targets, out of scope), `rubric` (weights sum to 100), `reference_solution` (the walkthrough,
EDITORIAL-STYLE §5), `concept_checks` (3+ MCQs), `follow_ups`, `revision_card`.

- **HLD** adds `estimates` (numbers with `tolerance_pct`, `unit`, `working`, optional `solver`; auto-checked),
  `expected_components` (`must` or nice-to-have, with why), `api`, `data_model`, `diagram` (Mermaid),
  `deep_dives`, `trade_offs`, `failure_modes`. At least 3 estimates and 6 components.
- **LLD** adds `entities`, `patterns` (with why), `diagram` (class diagram), and a `kata`: an `io_protocol`, the
  same `tests` for every language, and `implementations` in **at least two** languages (each with starter `files`,
  `solution_files`, `bundle_order`), plus a `change_request` (new requirement and tests) with `change_files` per
  language that pass the old tests and the new ones. Joined by the bundling rules of section 8.

## 10. Variants (per-learner)

- Parameters change what makes a copied answer wrong: a constant (a modulus, `k`, a fee), a dataset value, a date,
  numbers in an aptitude stem. Names and stories may change too.
- `sets[0]` is the default. For each set the validator substitutes `{{name}}` everywhere and runs the full gates:
  DSA and SQL recompute every expected output from the reference for that set (literal `expected` values are checked
  for `sets[0]` only); an MCQ's `solver` runs for each set; its `values` fill the remaining `{{name}}` in the stem, options and
  explanation; the options must stay distinct and the keyed one must equal the solver's answer, in every set. The
  upload's runner gates check only `sets[0]` of a DSA or SQL item for now, and the report says so.
- The editorial is written for `sets[0]` and shown with the learner's own values substituted. In an MCQ, write every
  number that changes as a placeholder (a parameter, or a value the solver prints); in a DSA or SQL editorial, keep
  worked numbers to the example of `sets[0]` and say so.
- **Stored as** (needs platform support): one materialised copy per set; a learner gets set
  `hash(learner id, slug) mod sets.length`; the same learner always gets the same set.

## 11. Gates and the upload flow (for part B)

`node scripts/content-validate.mjs <bundle-or-folder>` runs these; the console's bulk upload runs the same (gates 1
and 2 are the upload's own code, from `packages/api/dist/`). Each problem in a report names its gate; the console
shows the gate's name in words (`GATE_WORDS`, `BulkUpload.tsx`). The names in the third column are the ones a report
uses (plan D16).

| # | Gate | Report names it | Types |
|---|---|---|---|
| — | Reading the bundle: the ZIP, `$file`, the manifest's schema and its stages, checkpoints and track translations | `file`, `manifest` | all |
| 1 | Schema (the files in [schema/](schema/)) | `schema` | all |
| 2 | Semantics: slug unique in the bundle, difficulty matches level, required test groups and totals, references in every language, editorial headings, word count ≥ 85% of target (a `long` DSA editorial: of its level's target, §4), the Notes, `[[code-tabs]]` and every `[[visual:id]]` present, no links to other problem sites, rubric weights sum to 100, MCQ options distinct and the key in range, the track declared and each position free; P03: an L0 editorial's one `### Direct approach` (Hinglish `### Seedha tareeka`) and 800 words for a `standard` one (§4), a hands-on task's test groups (§7, a warning until P07); v1.1: every `[[img:key]]` named in `media` (§2i), each glossary term once; 142w: `seo` in plain English, each keyword once (§2j) | `rules`, `duplicate` (a slug or title twice in the bundle) | all |
| 2 | Language (P03): the rules L1–L15 of §2h on every translation and every item written in Hinglish. Errors: L1 a language the item needs, L2, L3 (keys, lists, `keep_base`), L4 (code blocks, markers, headings; a translated editorial as an editorial in its language), L5 numbers, inline code and web addresses in the statement, formats, constraints, statement rules, hints, stem, options and quiz, L6 cut short, L7 length, L8 not translated, L9 Devanagari, L15 links and lines that show as plain text where a code block or heading was meant. Warnings: L1's one-language note and F1-A2's small change (the upload only), L5 elsewhere, L6 out of range, L7 under the target (85% of it or more), L10, L11, L13. L12 is reported under `rules`, L14 under `duplicate` (gate 11) | `language` | Learn types (project, system-design: L1 a warning) |
| — | Version rule (§2a) | `version` | all |
| 3 | Constraints: every test input passes the item's `validator` | `constraints` (`generator` when a generator fails or makes a test over 1 MiB) | DSA |
| 4 | References agree: the Python reference makes the expected outputs; every reference in every language passes every test on the runner | `reference` | DSA, SQL |
| 5 | Brute agrees on the groups it is held to | `brute` | DSA |
| 6 | Wrong solutions fail, with their `expect` verdict | `wrong` | DSA, SQL |
| 7 | Starters compile and do not pass | `starter`, `hands-on` | DSA, SQL, hands-on (project and LLD: not run yet) |
| 8 | Runnable code prints its `expected_output`; hands-on solutions pass | `code`, `hands-on` | lesson (project and LLD: not run yet) |
| 9 | Solver matches the key (each variant set) | `solver` | MCQ, HLD estimates |
| 10 | Mutation: the Python reference's small mutants are killed by the tests; ≥ 95% is the goal, equivalent mutants are marked by the reviewer. Offline only today (`--mutate`); in the upload from P36 | `mutation` | DSA |
| 11 | Duplicate check: title and statement similarity against the bundle and, in the console, the bank (0.85 and over fails, 0.6 and over is a warning); in each language (L14) | `duplicate` | all |
| 12 | **(P04)** Traced dry run: the harness runs the Python reference on the visual's input and builds its frames | `visual` | DSA, lesson |
| 13 | **(P05)** Pictures, at intake (§2i) | `media` | Learn types |
| — | **(P35g)** Time limits against the references' timings (today a warning per slow reference, §4) | `time-limit` | DSA |
| — | The runner could not be reached or did not answer; the item could not be saved; the check itself failed | `runner`, `store`, `internal` | all |

What the upload's runner gates do not check yet is said in every report it applies to: mutation, the time-limit
gate, variant sets after the first (DSA, SQL), and the runner gates of projects and LLD katas.

**Depth check (before a long editorial goes in; not an upload gate).** `node scripts/content-editorial-depth.mjs
<item or stage folder>` reads every DSA editorial in each language (tracker 142w; EDITORIAL-STYLE §6). An error: a
paragraph of 12 words or more twice. Notes: a `long` editorial under 85% of its level's target (the gate fails it
too); 8-word phrases repeated over 3% of the text (or one 6 times); a `long` editorial's Understand, Coming Up or
Testing step under a third of its share of the level's target; fewer worked examples, wrong turns or solved variants
than the level asks; no proof from L1; no "Related problems"; a `related` slug no item under `content/` has. A
warning: a `long` editorial from 85% of its target up to it, as at the gate. `--strict` makes the notes errors, never
the warning, so it fails nothing the gate passes for length (the editorial pilot, Claude's drafts and intake use it);
`--all` reads `standard` editorials in full too; `--json` for a machine. It counts the markers EDITORIAL-STYLE §6
names, in English and Hinglish: `**Variant 1:**` or `**Variant A:**` (a heading or bold), `### Solved variants` /
`### Hal kiye hue variants`, a wrong turn's `### Wrong approach` / `### Galat approach` heading or its "But this
gives the wrong answer!". On the 1,672 launch editorials (all `standard`) it finds 1 repeated paragraph
(`lcm-one-to-n`) and 1 phrase note.

**Intake (before a writer's work goes in; not an upload gate).** `node scripts/content-intake.mjs <delivery folder>`
takes DSA editorials (`<slug>/editorial.md`, `editorial.hg.md`, the search fields as front matter) and lessons (the
writer kit's folder) into `content/launch`, all or nothing, through G1 (gates 1–2 above, with the stage's manifest),
G2 (version + 1; a DSA editorial `long` at its level's target), G3 (the diff guard: only what a writer writes changes),
G4 (the depth check, `--strict`), G5 (worked examples written `Input: ... Output: ...` run through the Python
reference) and G6 (`content-launch-dupes.mjs`): [INTAKE.md](INTAKE.md). A lesson's programs are left to gate 8.

**Upload flow:** file (JSON or ZIP) → gates 1–2 and the version rule for every item, while the request waits (fast;
the report lists every problem) → gates 3–11 on the runner, outside the request, in the judge's own **content lane**
(behind every learner's run, on our own runner, never Judge0; plan P16) → each item that passes goes in as a
**draft** (published false) with its version, hash and report; items that fail are not stored and the report says
why → a reviewer reads and presses **Publish**; then Learn shows it.

- **Intake caps (console uploads, plan P16):** an organisation may have at most **3,000 items waiting** for their runner
  gates, this upload's included, and make at most **60 console uploads an hour**. Past either the upload is refused
  as busy (HTTP 429) and nothing of it is kept: try again later, or when some have finished. The repository's
  content import (`npm run import-content -w @parikshaa/api`, the "Content import (VM)" workflow, docs/STAGING.md §2a)
  is not held to the caps: it runs on the server, one stage folder at a time, each waiting for its runner gates
  before the next; its waiting items still count against the console's waiting cap.
- **Who publishes (plan P06):** the Owner or a **Content reviewer**, signed in with a second factor (TOTP) in that
  session; without it publishing answers 403 `two_factor_required`. A **Content editor** (person or API key) uploads
  and edits drafts only.
- **What publishing refuses** although every gate passed: section 12, "Publish refusals".
- **Review rule** (owner, F6): every **premium** item is read in full before publish; **public** items are sampled (at
  least 1 in 10 per bundle, and every item of a new author's first bundle); the A2Z path is read in full.

## 12. Needs platform support (part B)

What the DB and API do not have today, by field. The upload keeps every value with the item's version (the
`content_items` table: slug, type, version, hash, bundle, the item's JSON, review state, report) and does what the
last column says.

**Publish refusals** (`packages/api/src/content-publish-rules.ts`): an item that passed every gate is still refused at
**Publish** when Learn cannot show part of it yet. The publish answer lists it under `refused[]` with its `code` and a
message; the rest of the selection publishes.

| Code | When | Until |
|---|---|---|
| `needs_platform` | The item has a part Learn cannot show yet: none today (every switch of `V11_PUBLISH_READY` is on) | — |
| `premium_unsupported` | A `tier: premium` DSA, SQL or MCQ item: "premium problems are not locked yet: publish it as public, or wait for the problem lock (P40)" | P40 |
| `premium_unsupported` | A `tier: premium` lesson with quiz questions or hands-on tasks (every lesson has a quiz): they would be published as practice problems any learner can open | P40 |
| `placement_tier` | A premium lesson inside its track's free modules, or a public lesson after them. **Off today** (`PLACEMENT_TIER_ENFORCED`): `free_modules` is per stage bundle, so nothing is refused for placement | P38 (one `free_modules` for the whole track) |

**Reserved items publish hidden** (P44, migration 0116): the row is `reserved` and never `published`, which a check in the
database holds, so it is in no list, search, count, sitemap, contest, track, quiz or problem of the day; staff see it
marked "Reserved" and cannot show it (409 `reserved`). A new version without the flag is an ordinary problem again.

Translations, dry runs and pictures **publish** (launch preview, owner 30 Nov 2026: `V11_PUBLISH_READY.translations` and
`traceVisuals`; pictures since lane 3A, 8 Dec 2026: `media`). A dry run Learn can draw (a traced one whose built doc
matches the item, a lesson's hand-written `frames@1`) is written as a `content_visuals` row, and its `[[visual:id]]`
marker stays in the text only where that row exists; any other is text, as below. Pictures are written as uses behind
the lock of the text they are in (statement, editorial, lesson; a lesson's quiz and hands-on problems take the lesson's).
Learn reads both with `embeds=1`; any other reader gets each marker as its alt text. **Pictures need picture storage:**
a server without it (production until the `learn-media` bucket is set up, plan O28) refuses an item with a picture at
intake ("this server keeps no pictures yet"); development and CI keep the bytes in the library's rows. Publish refuses
an item whose picture was taken down (M2b) or left the library since its check, before anything of it is written.

| Need | Fields | Until then |
|---|---|---|
| Item versions, hash, source bundle, review state | `version`, `authoring`, manifest | Kept in `content_items`; `practice_problems`/`prep_lessons` hold the published projection |
| Per-item Plus lock | `tier: premium` | Lessons are locked by their place (after the site's free modules, its Plus setting); problems have no lock, so premium problems and premium lessons are refused at publish (above) until P40 |
| A track's own free modules | manifest `tracks[].free_modules` | Kept for the placement rule (off); Learn uses the site's Plus setting until P38 |
| Two languages on Learn | `translations`, `manifest.languages`, `tracks[].translations` | Kept with the item and the upload; Learn shows the base language until P19 (and the reading switch, P24) |
| Traced dry runs | `visuals` with `trace@1` / `frames@1` | Published as `content_visuals` rows with their markers (P20a, lane 3A); the console upload's worker builds a traced one as the content import's visuals command does. One that does not build is a warning: the item passes and shows the alt until the visuals command builds it |
| Per-language time limits | `limits.time_ms` | Stored as `limits.timeMsByLanguage` (lane 2A), the largest as `limits.timeMs`; the judge takes the answer's language's (P35g) and Learn shows it beside the language (P35u) |
| Static hint rungs 2–3 | `hints[1..]` | `hints[0]` goes to `hint`; the rest stay in `content_items` |
| Brute, wrong solutions, generators, validator, test plan, structured constraints | DSA | Kept for the gates; tests materialised into `question.tests` |
| Large tests in object storage | DSA `random_large`, `anti` | Inline in `question.tests`, each input and expected output ≤ 1 MiB until P37 (tests over 64 KB by hash from a private bucket, the runner up to 16 MiB; plan D25) |
| Expected outputs from C++ | `expected_from: cpp` | Accepted and kept; the Python reference makes them until P35g |
| Code tabs and visuals renderer | `[[code-tabs]]`, `[[visual:id]]` | Replace `[[code-tabs]]` with one fenced block per reference; a dry run Learn draws keeps its `[[visual:id]]` (above); any other visual is text: an authored dry run (`frames@1`) as its alt in italics and a numbered list of its step captions, a traced one (`trace@1`) as its alt only (plan 142p, 3 Dec 2026; before: a table of frames); `// viz:` and `# viz:` markers stripped from the code tabs, line numbers kept |
| Pictures from a bundle, pictures on Learn | `media`, `[[img:key]]`, MCQ `images` | Taken since lane 3A (P18, P20b): intake reads each file's header only and keeps the file with the upload; the worker phase encodes each new one into the library once (WebP, at most 1600 px a side, and an 800 px copy); publish writes its uses (an MCQ's `images` by hash, listed to Learn as `stem-<n>`). Learn lists and serves them (lane 3B, P23). The repository's import holds a stage folder to the bundle's picture limits a chapter folder at a time (300 pictures, 18 MB, 600 MP; a chapter over them fails alone) and keeps at most 128 MiB of new picture files per import (above it the import is refused whole: upload the chapters from the console); a console ZIP is one bundle. No picture storage: refused at intake (above) |
| Glossary toggle | `glossary` | Kept with the item; the statement's "Shabdkosh" toggle comes with P46 |
| Java starter fold | `// fold:start In` … `// fold:end` in a Java starter | Plain comments; the editor folds them from P46 |
| Stages on Learn | manifest `tracks[].stages` | Kept with the upload's manifest; Learn takes its stages from the curriculum map until P38 |
| Reserved pool, checkpoints, timed attempts | `reserved`, manifest `tracks[].checkpoints` | On the site since P44 and P45: `practice_problems.reserved`, `prep_checkpoints`; learners' attempts under `/practice/<site>/stage-tests`, on the server's clock (`learn-stage-tests.ts`; the switch Stage tests in Learn settings, on by default) |
| Revision card text | `revision_card` | Keep; cards today come from wrong answers |
| Related links | `related` | Resolve to links at publish; missing slugs are a warning |
| Variants | `variants` | Materialise one copy per set; assign per learner (section 10) |
| Company claims | `tags.companies` | `prep_companies` + `prep_company_reports` (source `staff`) for verified ones only |
| Project and LLD kata page, multi-file editor and runner | `project`, `system-design.kata` | Join files by the bundling rules (section 8) into one runner source |
| HLD case page, rubric review | `system-design` (hld) | Estimates as `numeric` problems, concept checks as `mcq` problems |
| Lesson sections as structured blocks | `lesson.sections` | Render to Markdown in `prep_lessons.body`: each code block, then its caption, its `stdin` as "Input:" (since lane 3D) and its `expected_output` as "Output:" |
| Hands-on tasks after a lesson | `lesson.hands_on` | `practice_problems` placed after the lesson in its module |

## 13. Quick reference: limits

| Limit | Value | From |
|---|---|---|
| Slug | `^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$` | DB check |
| Title | 1–160 characters (the schemas ask for 3 at least) | DB check |
| Lesson body | ≤ 200,000 characters | DB check |
| Bundle file | ≤ 20 MiB as uploaded; a ZIP ≤ 60 MiB unpacked and ≤ 2,000 files | `BUNDLE_LIMITS`, content-bundle.ts |
| Items in one bundle | ≤ 600 in the console; ≤ 1,000 in a stage folder the repository's import reads | `BUNDLE_LIMITS`, `FOLDER_LIMITS` |
| Console uploads | ≤ 60 an hour and ≤ 3,000 items waiting per organisation, else 429 busy (the repository import is exempt) | `INTAKE_LIMITS`, content-uploads.ts |
| Test input, expected output | ≤ 1 MiB each until P37 (lanes: ≤ 900 KB) | runner, `RUNNER_TEST_BYTES` |
| Literal test in a test plan | over 2 KB is a warning: use a generator | gate 2 |
| Tests per DSA problem | L0 15 · L1 20 · L2 30 · L3 40 · L4 50 at least, 400 at most | gate 2 |
| Tests per run request | 100 (the validator batches) | runner |
| Source | ≤ 256 KB | runner |
| Time limit | ≤ 10,000 ms | runner |
| Memory | 32–1,024 MB | runner |
| Lesson | 5–20 sections, ≤ 6 code blocks a section (3 programs in C++ and Java), 1 visual a section (drawn at its end), 3–10 quiz questions, ≤ 3 hands-on tasks with ≥ 3 tests each (≥ 8 by group, §7: a warning until P07) | lesson schema, `prep_lesson_quiz` |
| DSA editorial length | `long`: L0 3,000 · L1 5,500 · L2 9,500 · L3/L4 11,000 words, failing below 85% in each language; `standard` L0: 800; `target_words` 200–12,000 | gate 2 (`LONG_EDITORIAL_WORDS`), schema |
| Search fields (`seo`) | title 10–60 characters, description 120–155, 4–8 keywords, English plain text | common schema, gate 2 (§2j) |
| Pictures | ≤ 20 `media` an item, ≤ 4 MCQ `images`; alt 15–300 characters, caption 2–300, brief ≤ 1,000. From P05: ≤ 5 MB a picture, ≤ 300 pictures and ≤ 18 MiB of pictures a bundle | schemas; F3 §3.3 |
| Glossary | ≤ 30 terms an item; term 1–60 characters, meaning 3–400 | common schema |
| Tracks | ≤ 20 a manifest; `free_modules` 0–60 | bundle schema |
| Stages | ≤ 20 a track, ≤ 60 modules a stage, title ≤ 80 characters | bundle schema |
| Checkpoints | ≤ 60 a track; 1–10 sets of 1–60 slugs; `minutes` 5–600; `pass_percent` 1–100 | bundle schema |
| Languages | `c` (gcc C17), `cpp` (g++ C++17), `java` (class `Main`), `python` (3), `javascript` (Node), `sql` (SQLite 3) | `packages/runner/src/languages.ts` |
| Text languages | `en`, `hi-Latn` | `packages/core/src/text-language.ts` |

## 14. Aptitude topics, sets, mocks and lesson quizzes (`practice-tools@1`)

A file of its own, not an item of a bundle: Console → Content → Aptitude and quizzes → Bring in a file. Schema:
`docs/content/practice-tools/practice-tools.schema.json`; sample: `content/practice-tools/percentages.json`. Check one
offline with `npm run build && node scripts/practice-tools-validate.mjs <file>`.

- **Questions first.** `questions` name `mcq@1` items already on the site by `slug` (a bare slug is 1 mark, nothing off
  for a wrong answer; or `{"slug", "marks": 1–10, "negative": 0–marks}`). Upload them as a bundle before this file. A
  code problem cannot be in a set. A question kept hidden on the site may be in a mock: learners meet it there first.
- **Topic**: `slug`, `section` (one of the site's: `quantitative`, `logical`, `verbal` unless staff changed them),
  `text` in `textLanguage` (`en` by default) and, if written, `otherText` in the other language. Each has `title`,
  `summary`, `theory` and `cheat`.
- **Theory** is Markdown (section 2's), with maths between `$…$`, or `$$…$$` on lines of its own; `\$` is a dollar. The
  maths understood: `\frac`, `\sqrt[n]`, `^`, `_`, `\left( \right)`, `\text`, `\bar`, `\binom`, `\sum`, `\times \div \pm
  \le \ge \ne \approx \infty \therefore`, Greek letters. Anything else is shown as written.
- **Cheat sheet**: parts in order, each `{"type", "title", …}`: `table` (`columns`, `rows` of the same length), `list`
  (`items`), `faq` (`items` of `{"q", "a"}`), `text` (Markdown). Maths works in all of them.
- **Sets** 1–4 and **mocks** 1–2 of a topic: `number`, `minutes` (1–240, always timed), `questions` (1–60), and if
  wanted `title`, `summary`, `hinglish`, `passPercent`, `shuffle`, `instructions` (else the site's).
- **Quizzes**: `kind` `module_quiz` or `topic_quiz`, `afterLesson` (the lesson's slug: a module's last one for a module
  quiz), `title`, `questions`; `minutes` may be left out for no limit.
- What is new comes in hidden, for staff to look at and show. What is there already (a topic by `slug`, a set by its
  number, a quiz by its lesson and kind) is changed where it stands, and stays shown or hidden as it was.
  Changing what learners see needs the right to publish; the check says so before anything is written.
- **A language left out stays.** Without `otherText` (a set: without `hinglish`), what the site has in the other
  language is kept, and so is the topic's video without `videoUrl` (`""` takes it away). Everything else of a topic, set
  or quiz in the file becomes as the file says. To take a language away, use the console's editor.
- **All or nothing.** A file is written whole; if one part is refused, nothing of it is.
- `questions` and `misses` cannot be a topic's `slug`: Learn has pages at those addresses.
