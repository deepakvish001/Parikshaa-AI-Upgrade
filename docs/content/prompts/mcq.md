# Prompt: aptitude / CS / language MCQ (schema `mcq@1`)

Paste: `_shared-rules.md`, this prompt, `common.schema.json`, `mcq.schema.json`, two samples from
`content/samples/aptitude/`. Then the request.

---

Write the requested number of questions as a JSON array of `parikshaa.content/mcq@1` objects, each in simple English
with its Hinglish translation (shared rule 5).

- `kind`: `mcq` (exactly 4 options, one right; `correct` is its index) or `numeric` (`answer`, `tolerance`, `unit`).
- Options: same form and length (all numbers in the same unit, all sentences of a similar length), in a natural
  order (ascending numbers). No "all of the above"/"none of the above". Each wrong option is a real mistake:
  write it in `distractors` (`{option, mistake}`), e.g. "added the percentages instead of multiplying".
- `explanation` (EDITORIAL-STYLE §5): `### Understand` (what is asked, what is given), `### Plan` (the concept or
  formula; when a shortcut works), `### Solve` (numbered steps, every number shown), `### Check` (units, a rough
  estimate, and why each wrong option is wrong). Hinglish: `### Samjho`, `### Plan`, `### Hal`, `### Jaancho`.
- `shortcut` when one is honest. `time_target_sec`: what a prepared student needs (quant 60–120, verbal 45–90).
- **`solver` is required for quant** and for any logical item that can be computed (series, arrangements,
  calendars, blood relations as a search): a Python 3 program that reads a JSON object of parameter values
  (`{}` when there are no variants) and prints one line `{"answer": "<the right option's exact text>"}` (or a number
  for numeric). It must compute, not print a constant. The answer is the **English** option's text: the Hinglish
  options are the same options, in the same order.
- **Variants** (quant, when the request asks): `variants.params` and 3–5 `sets`; the stem uses the parameters as
  `{{name}}`; the options and the worked explanation use `{{name}}` for every number that changes, and the solver
  prints those as `"values": {"name": ...}` next to `"answer"`. The keyed option must equal the answer in every
  set, and the four options must stay different. The translation uses the same `{{name}}` in the same fields.
- Verbal: a `passage` (120–250 words, ours) shared by its questions (same `passage.id`); grammar and vocabulary
  in Indian-English workplace contexts; no idioms that need a native speaker to judge.
- CS quizzes (`cs-*`), language output-predict (`lang-*`): the code in the stem must compile and print what the
  right option says; state the language version if it matters. The code block is the same in both languages.
- **Pictures**: none unless the request asks (shared rule 10). A figure question puts its pictures in `media` and
  names them with `[[img:<key>]]` in the stem or the options. Do not use `images`: the upload refuses any MCQ with
  `images` until it can store pictures (slice P18).
- `reserved: true` only when the request says the question is for a checkpoint (publishing holds reserved questions
  back until the reserved pool exists, slice P44).

**Translation** (`translations["hi-Latn"]`, CONTENT-FORMAT §2h): `title`, `stem`, `passage` (`{id, title, text}`,
when the item has one), `options` (all, the same count and order), `unit` (numeric), `explanation`, `distractors`
(each `{option, mistake}`, matched by `option`), `shortcut`, `revision_card`, `glossary` (by `term`), `media` (each
`{key, alt, caption}`, by `key`). Every number and every inline `` `code` `` span in the stem and the options exactly
as in the English (numbers as digits, code never translated): a difference there is an error.

**Request**
```
section: <aptitude-quant|aptitude-logical|aptitude-verbal|cs-os|...>   topic: <label>   count: <n>
difficulty mix: <e.g. 3 easy, 5 medium, 2 hard>   tier: public (premium waits for the problem lock, P40)
text_language: en   translations: hi-Latn
slug prefix: apt-<topic>-   start number: <n>   author: <name>   variants: <yes for quant|no>
reserved (optional): true, for checkpoint <id>
```
