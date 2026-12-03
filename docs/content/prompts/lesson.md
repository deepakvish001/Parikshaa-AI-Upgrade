# Prompt: lesson (schema `lesson@1`): CN, OS, DBMS, LLD, OOD, the C/C++/Python/Java/JS courses, and the DSA + CP curriculum

Paste: `_shared-rules.md`, this prompt, `common.schema.json`, `lesson.schema.json`, one CS sample and one language
sample from `content/samples/lessons/` and `content/samples/language-lessons/` (for the DSA + CP curriculum, one
finished lesson from `content/launch/`). Then the request.

**The DSA + CP curriculum's lessons** are written by the owner's writers from 3 Dec 2026 (owner decision 11, tracker
142w): in English, in the writer kit's Markdown ([WRITER-GUIDE.md](../WRITER-GUIDE.md), [templates/](../templates/)),
from a brief per chapter ([briefs/](../briefs/), made by `scripts/content-briefs.mjs`); a converter turns the folder
into this JSON. For those lessons, use the **Translation** part below to write the Hinglish of a writer's lesson. The
rest of this prompt stays for the other courses.

---

Write ONE lesson as a `parikshaa.content/lesson@1` JSON object (CONTENT-CATALOG §3b, EDITORIAL-STYLE §5), in simple
English with its Hinglish translation (shared rule 5).

- `course`: from the request. `dsa` is the DSA + CP curriculum (docs/content/curriculum/DSA-CP.md): follow the
  chapter's reading sections from `dsa-cp.json`, in order; its lessons may teach without runnable code or a hands-on
  task when the chapter has none. `lang-*` lessons always have both.
- 8–15 minutes: 1,200–2,500 words across `sections` (the validator fails below 800 and warns below 1,200). A `dsa`
  lesson of S0–S5: about 2,500 words (the chapter's `reading.target_words` or 2,500, whichever is more).
- Rich blocks (CONTENT-FORMAT §2d): `> [!NOTE]`, `> [!TIP]` and `> [!WARNING]` callouts; `> [!STEPS]` with a numbered
  list (`**Title**: text`) for steps that belong together; GitHub tables. A program goes in the section's `code`, never
  as a fence in its `body`: the C++ entry, then the same program in Java, each with a `caption` naming its example
  ("Example 2: the courier charge, C++"), since Learn shows a section's code after all its text (CONTENT-FORMAT §7a;
  no tabs in a lesson yet). At least one picture or visual in every lesson, and a dry run where the chapter has
  `visual_dry_run`: one `visual` a section, drawn at its end, with no `[[visual:...]]` in the body (gate 2 refuses
  it). The `misconception`, `interview` and `summary` sections become their own cards on Learn: do not wrap them in a
  callout.
- `sections` in this order: `why` (2–4 sentences: where this shows up in real work or an interview), one to four
  `concept` sections (one idea each, short paragraphs, bold the key line, a `visual` where a picture helps:
  `mermaid` for sequence/state/class diagrams with `data.source`, `table` with `data.headers` and `data.rows`,
  `timeline`; always `alt`), an `example` (worked, with numbers or code), a `misconception` ("Many students think
  X. Actually Y, because Z."), an `interview` section with 3–5 `qa` pairs (answers 2–5 sentences, as a strong
  candidate would say them), a `summary` (5 bullets).
- `code` blocks (at most 6 in a section: 3 programs in C++ and Java): `{lang, src, runnable, stdin, expected_output, caption}`. Every block with
  `expected_output` is run on the runner (C gcc C17, C++ g++ C++17, Java class `Main`, Python 3, Node, SQLite) and
  must print exactly that. Language lessons: every example is runnable with `expected_output`; CS lessons: use a
  small Python or SQL simulation where it helps (a page-table lookup, a normal-form split). The DSA + CP curriculum
  shows every program in C++ and in Java (the same program twice).
- `quiz`: 3–5 MCQs with 4 options and an explanation each, testing understanding, not recall of a sentence (the
  curriculum's chapters give their own count, up to 10).
- `hands_on` (required for language lessons, optional otherwise; at most 3): one task with `starter` (compiles,
  fails), `solution`, and `tests` (stdin → exact stdout), visible and hidden. Give each test its `group`:
  `samples`, `minimal`, `boundary`, `edge` or `random`. Write at least 8 tests with at least 2 in each of `samples`,
  `minimal`, `boundary` and `edge`, and at least one hidden: the validator needs 3 tests, visible and hidden, and
  names what a task lacks of the 8 ("samples 1/2", "no hidden test"; a warning until the samples are rewritten in
  P07, then an error). Each test's input and output stay under 1 MiB.
- `revision_card` (front: a question; back: 3 lines), `outcomes` (2–4 "can ..." lines), `prerequisites`, `next`.
- `glossary` when the request asks (shared rule 13).

**Translation** (`translations["hi-Latn"]`, CONTENT-FORMAT §2h): `title`, `outcomes` (all, in order), `sections`
(every section, in order: `heading`, `body`, `code` when its blocks have captions (one entry per block, in order:
`{caption}`, or `{}` for a block without one), `visual` as `{alt, data}` with only the text inside `data`, `qa` as
`[{q, a}]` in order), `quiz` (every question, in
order: `stem`, `options` in the same order, `explanation`), `hands_on` (each `{id, title, task}`, matched by `id`),
`revision_card`, `glossary` (by `term`), `media` (by `key`). Code blocks inside a body are byte for byte the
English ones; `src`, `stdin`, `expected_output`, starters, solutions and tests are never in the translation. The
Hinglish body is as long as the English (the 800-word floor applies to each language; under half the English's
words in a field is "cut short", an error).

**Request**
```
slug: <course>-<topic>   course: <cn|os|dbms|lld|ood|lang-c|lang-cpp|lang-python|lang-java|lang-javascript|sql|hld|dsa>
title: <...>   difficulty: <easy|medium|hard>   tier: public (premium lessons wait for the problem lock, P40)
text_language: en   translations: hi-Latn
must cover: <bullet list from the syllabus>   prerequisites: <slugs>   next: <slugs>
author: <name>   placement: {...}
```
