# F1: Content in two languages (simple English + Hinglish)

Design for one feature of the Learn launch (owner's request, 29 Nov 2026: "simple english me chapter ho aur hinglish me
bhi, dono lang"). Written from the code on `main` at `5539435`. Nothing in the repo is changed by this doc.

Scope: every text a learner reads in uploaded content (lessons, problem statements, editorials, hints, MCQ
stems/options/explanations, dry-run captions, image and visual alt text, track and module names) exists in English and
in Hinglish; Learn shows the one the learner picks. Out of scope here and owned by other features: the dry-run slider
itself (F2), image upload from bundles (F8), the admin CRUD screens (F6). F1 defines the text contract those features
must follow.

## Review amendments (29 Nov 2026)

After the security and feasibility review, the integrated plan (`PLAN.md`, same folder) changed parts of this design.
Where this section or PLAN.md differs from the text below, they win. Slice names (P03, P09, …) are PLAN.md's.

- **F1-A1 (VF9) L1 scope.** L1 and `REQUIRED_TEXT_LANGUAGES` apply to the Learn types only (`dsa-problem`,
  `sql-problem`, `mcq`, `lesson`). Project and system-design items get no `translations` in v1.1; their report says
  "not on Learn: language not required". Samples: the 41 Learn-typed ones are translated in P07, one folder per commit,
  and `manifest.languages` flips in the last commit; the 20 project/system-design samples stay one-language. (§3.2,
  §3.3, §3.6, S10)
- **F1-A2 (VF28) Later versions of live items.** For a slug whose published version had fewer languages, L1 requires
  the published version's languages ∪ the manifest's; a missing new language is a warning ("Hinglish missing: add it in
  the next version") unless the base text changed by more than 20% (shingle similarity < 0.8), then an error. A typo
  fix to a one-language live item is never blocked, also after P43. (§3.6)
- **F1-A3 (VS23) L15 link hosts.** New rule: every Markdown link in learner text, in every language, points to a host
  in `LINK_HOSTS` (constant in `content-text.ts`: cppreference, Oracle docs, Python docs, MDN, PostgreSQL docs,
  cp-algorithms; the owner may extend it); any other host is an error. (§3.3)
- **F1-A4 (VF16) Migration and backfill.** The migration is `0079_text_languages.sql`. `text_language` is backfilled
  from the **published** item (join `content_upload_items` on `(org_id, namespace, slug, hash = c.published_hash)`),
  not from `content_items.item`, which may be a newer draft. `languages` on `content_items` and `content_upload_items`
  is backfilled as `ARRAY[COALESCE(item->>'text_language','en')] || ARRAY(SELECT jsonb_object_keys(item->'translations'))`.
  Migrate test on a database with a published Hinglish item, an English item, and v1 published + v2 draft in another
  language. (§3.4)
- **F1-A5 (VF37) Fallback line.** "This is in English only for now" shows only when the learner chose Hinglish
  explicitly (stored `parikshaa.learn.text`), or once per session as a dismissible note; one-language items (the
  starter packs) show a quiet "English" pill. (§3.8)
- **F1-A6 (D5, VS6)** The staff PATCH/PUT translation fields and the editor Segs in `Practice.tsx`/`PrepAdmin.tsx` are
  not built; translations are edited in the content manager (F4). The legacy routes answer 409 `managed_by_content`
  for content-owned ids from P10. (§3.7, §3.9)
- **F1-A7 (VF1)** `translations` is never selected by list queries: learner lists use
  `PracticeStore.problemSummaries` (P08b), which carries no `question`, editorial or translations. (§3.4)
- **F1-A8 (VF17)** The text-language seam is `packages/api/src/content-view.ts` (PLAN D9), not a separate
  `text-language.ts` seam in the API. Every Markdown field a learner route returns without `embeds=1` has its markers
  replaced by escaped alt text (`withMarkerAlt`). (§3.5, §3.7)
- **F1-A9 (VF34)** `packages/core/src/text-language.ts` is exported from `browser.ts` as well as `index.ts`, so web and
  console can import it.
- **F1-A10 (VS17)** Alt and caption text is escaped when spliced into Markdown; gate rule: alt and caption contain no
  `[[`, `](`, URLs or backticks.

---

## 1. Goal

1. **Format:** an item carries its text in both languages, in one file, without breaking the 61 sample items on disk
   (`content/samples/**/item.json`; the plan counts 70/71) or any other item written to format v1.
2. **Gates:** the bulk upload refuses an item whose second language is missing, cut short, untranslated, or says
   different numbers than the first; it warns where English is not simple or Hinglish does not read as Hinglish.
3. **Storage:** at Publish both languages reach the database, next to the rows Learn already reads.
4. **API:** Learn asks for a language; the API answers in it, and every existing lock (editorial after solve, Plus
   lock, contest, hidden tests) holds identically in both.
5. **UI:** a "Padhne ki bhasha" switch (English / Hinglish) on reading pages, defaulting from the learner's UI language
   (en → English, hg → Hinglish, hi → Hinglish), remembered on the device.

Done for the whole feature = a bilingual bundle goes from console upload to Learn, the learner switches language on a
lesson, a problem, an aptitude question and an editorial, every gate holds in both, and e2e + visual + axe are green.

---

## 2. Current state (what exists)

| Area | What is there today | File |
|---|---|---|
| Format | One language per item: `text_language` = `en` or `hi-Latn`, required on all 6 types | `docs/content/CONTENT-FORMAT.md` §2b; `docs/content/schema/common.schema.json` `$defs/text_language` |
| Language rules | Editorial `##` headings per language (`Samasya`, `Samasya samjho`, ...), aptitude `###` headings per language (`Samjho`, `Plan`, `Hal`, `Jaancho`); "Why this example?" or "Kyun ye example?"; time complexity or "samay" | `packages/api/src/content-rules.ts` (`EDITORIAL_HEADINGS`, `APTITUDE_HEADINGS`, `checkEditorial`); same in `scripts/content-validate.mjs` lines 264-371 |
| Samples | 59 `en`, 2 `hi-Latn` (`content/samples/lessons/os-deadlock-conditions`, `content/samples/aptitude/apt-quant-ages-hinglish`). Each is a separate item; there is no pairing | `content/samples/` |
| Prompts | "Simple English an Indian second-year student reads easily; or Hinglish ... when `text_language` is `hi-Latn`" | `docs/content/prompts/_shared-rules.md` rule 5 |
| `$file` | Any string may be `{"$file": "path"}`; `resolveFiles` walks the whole item recursively, so it already works inside any new nested block | `packages/api/src/content-bundle.ts` `resolveFiles` (line ~221) |
| Hash / version | Hash = SHA-256 of canonical JSON after `$file`; same slug + new hash needs a version bump once published | `content-bundle.ts` `contentHash`; `packages/store/src/content-store.ts` `versionDecision` |
| Variants | `defaultSet()` substitutes `{{name}}` in every string of the item, recursively (would cover a translation block for free) | `packages/api/src/content-gates.ts` line 84 |
| Schema in API | Generated copy of `docs/content/schema/*.json` | `packages/api/src/content/schemas.ts` via `scripts/content-schemas.mjs` (`--check` in tests) |
| Projection | `project()` turns an item into `practice_problems` / `prep_lessons` rows: `editorialText` (code tabs, `visualText` for dry runs as a table of `step/vars/note`), `lessonBody` (sections to Markdown), MCQ `fill()` with solver values | `packages/api/src/content-publish.ts` |
| Publish | `ContentUploads.publish` → writer `#problem()` (`ProblemDraft`) and `#prep.saveLesson`, `setLessonQuiz`, `#place` (tracks) | `packages/api/src/content-uploads.ts` lines 296-475 |
| Staging tables | `content_uploads`, `content_upload_items`, `content_items` (staff-only RLS: `tenant_isolation` RESTRICTIVE + `<t>_staff`) | `packages/store/migrations/0075_content_uploads.sql` |
| Live tables | `practice_problems` (`title`, `question jsonb`, `editorial`, `hint`, `published`), `prep_lessons` (`title`, `body` ≤ 200,000, `published`), `prep_tracks`, `prep_modules` (`title`). No language column anywhere | `migrations/0013_practice.sql`, `0019_prep.sql`, `0024_static_hint.sql` |
| Learner API | `GET /practice/:site/problems/:problem` (`practice.problem()`: editorial null until solved or 3 fails, `candidateQuestion` strips keys), `GET /practice/:site/lessons/:lesson` (`prep.lesson()`: body "" when Plus-locked), `POST …/lessons/:lesson/quiz` (answer text + explanation), `GET /practice/:site/problems`, `GET /practice/:site/tracks/:track` | `packages/api/src/practice.ts` line 418, `prep.ts` lines 256-320, `practice-routes.ts`, `prep-routes.ts` |
| Tutor | `replyIn: en | hi` on hint routes; rung 1 = the authored `hint` | `packages/api/src/prep-plus-routes.ts` line 47, `sahayak.ts` line 341 |
| Staff editing | Console problem editor edits `title`, `editorial`, `hint` of the live row (`PATCH /practice-admin/problems/:id`); lesson form (`PUT /practice-admin/lessons/:id`) | `packages/console/src/components/Practice.tsx` `ProblemEditor`, `PrepAdmin.tsx` `LessonForm` |
| Bulk upload UI | Report per item: badge, problems, warnings, Publish | `packages/console/src/components/BulkUpload.tsx` |
| UI language | `LearnLang = en | hg | hi`; Hinglish is Learn's own choice (`parikshaa.learn.hinglish` = "0" for English) over the app language (`parikshaa.language`); shell sets `lang` (`hg` → `en-IN`) | `packages/web/src/learn/text.ts` (`learnLangOf`, `useLearnLang`, `LEARN_LANGS`), `LearnApp.tsx` line 247 |
| Reading pages | Lesson reader, problem workspace (statement + editorial tabs), SQL, aptitude set; all render content through the brand's `Markdown` (elements, never HTML) | `packages/web/src/learn/LearnLesson.tsx`, `LearnWorkspace.tsx`, `LearnSql.tsx`, `LearnAptitude.tsx`, `packages/brand/src/markdown.tsx` |
| Kit | `Seg` (segmented control with `label`), `PaneHead`, `FocusBar` (`more` menu) | `packages/brand/src/kit.tsx` |

**What is missing:** a way for one item to hold both languages, any gate that compares two languages, a column for a
second language, an API parameter for it, and a switch in Learn. Starter packs (`packages/api/src/content/
dsa-starter.ts`, `aptitude-starter.ts`, `cs-fundamentals.ts`) are English (one Hinglish aptitude item) and are not
uploads.

---

## 3. Design

### 3.1 Decision: a `translations` block that mirrors the item's text

Three shapes were weighed:

| Option | For | Against | Verdict |
|---|---|---|---|
| A. Every text field becomes `string \| {en, hg}` | Side by side for the writer | Every reader of an item changes (gates read `item.editorial`, `item.options` for the solver key, `item.stem`); all 61 samples and both schemas' `type: string` change; `$file` per leaf; options as objects risk key drift | No |
| B. Separate translation documents (`item.hg.json`, type `translation@1`) merged at read | Translator works alone | Bundle reading, item detection and version rules get a second document kind; a translation can arrive without its item | No |
| **C. `translations: {"<lang>": {<same keys, text only>}}` in the item** | Item's own fields untouched, so every gate, `project()` and all samples keep working; `$file`, hash, version and variants already recurse into it; one walker can compare it with the item | Writer keeps two places in step (the gate checks it) | **Yes** |

`text_language` keeps its meaning: the language the item's own fields are written in (the **base**). `translations`
holds the other language(s). The base is free (`en` recommended, see §9 Q2); the schema forbids a translation in the
base language.

### 3.2 Format (CONTENT-FORMAT v1.1: additive, no schema id change)

`translations` is optional in every type's schema, so `parikshaa.content/<type>@1` items without it stay valid. Which
languages are **required** is a gate policy (§3.6), not schema.

**Rule of the mirror** (new CONTENT-FORMAT §2h "Two languages"):

1. A translation has only learner-visible text, under the same keys and nesting as the item.
2. Arrays are matched by the key the schema names in `x-match`: `id` (visuals, hands_on, milestones, passage), `group`
   (test_plan), `name` (approaches), `file` (images), `option` (distractors); otherwise by position, and then the
   lengths must be equal.
3. Code is never translated: `src`, `starters`, `solutions`, `schema_sql`, `stdin`, `expected_output`, test
   inputs/outputs, `{{name}}` placeholders, slugs, tags, numbers. Fenced code inside Markdown must be byte-equal.
4. `> **Note:**`, `[[code-tabs]]` and `[[visual:<id>]]` markers stay literal; editorial and aptitude headings use the
   translation language's set (already in `EDITORIAL_HEADINGS` / `APTITUDE_HEADINGS`).
5. Numbers are written as digits in both languages ("3 log", not "teen log"), so the parity gate can compare them.

**Example (MCQ, base English):**

```json
{
  "schema": "parikshaa.content/mcq@1",
  "slug": "apt-quant-two-tailors",
  "version": 2,
  "text_language": "en",
  "title": "Two tailors and one order",
  "stem": "Ravi stitches a shirt in {{a}} hours and Meena in {{b}} hours. ...",
  "options": ["2 hours", "2.4 hours", "3 hours", "5 hours"],
  "correct": 1,
  "explanation": {"$file": "explanation.md"},
  "images": [{"file": "tailors.png", "alt": "Bar chart of hours each tailor needs for one shirt"}],
  "translations": {
    "hi-Latn": {
      "title": "Do darzi, ek order",
      "stem": "Ravi ek shirt {{a}} ghante me silta hai aur Meena {{b}} ghante me. ...",
      "options": ["2 ghante", "2.4 ghante", "3 ghante", "5 ghante"],
      "explanation": {"$file": "explanation.hg.md"},
      "images": [{"file": "tailors.png", "alt": "Bar chart: har darzi ko ek shirt me kitne ghante lagte hain"}]
    }
  }
}
```

**Text keys per type** (each type schema gets `$defs/text`; `translations.additionalProperties` = `{"$ref": "#/$defs/text"}`,
`propertyNames` = `{"enum": ["en", "hi-Latn"]}`):

| Type | Keys in `$defs/text` |
|---|---|
| `dsa-problem` | `title`, `statement`, `input_format`, `output_format`, `constraints`, `statement_rules.{case,ties,no_answer,multiple_answers,output_when_empty,floating}`, `hints[]`, `approaches[]{name→match, summary}`, `editorial`, `test_plan[]{group→match, tests[]{explanation}}`, `visuals[]{id→match, alt, data}`, `revision_card.{front,back}` |
| `sql-problem` | `title`, `stem`, `hints[]`, `approaches[]{name, summary}`, `editorial`, `revision_card` |
| `mcq` | `title`, `stem`, `passage{id→match, title, text}`, `options[]`, `unit`, `explanation`, `distractors[]{option→match, mistake}`, `shortcut`, `images[]{file→match, alt, file_override?}`, `revision_card` |
| `lesson` | `title`, `outcomes[]`, `sections[]{heading, body, code[]{caption}, visual{alt, data}, qa[]{q, a}}`, `quiz[]{stem, options[], explanation}`, `hands_on[]{id→match, title, task}`, `revision_card` |
| `project`, `system-design` | Defined in slice S1b (not on Learn yet): `brief`, `requirements`, `milestones[]{id, title, instructions, hints}`, rubric descriptions; `scenario`, `clarifying_questions[]{q,a}`, `reference_solution`, `deep_dives`, `trade_offs`, `failure_modes`, `follow_ups`, `concept_checks[]` |

**Visual text** (`visuals[].data` in a translation holds only the kind's text keys; list in `content-text.ts`
`VISUAL_TEXT`, F2 adds its own when it extends the dry-run format):

| Kind | Text keys | Must stay the same |
|---|---|---|
| `dry-run` | `frames[].note` (and F2's `caption`) | frame count, `step`, `vars`, `array`, `prefix` |
| `table` | `headers[]`, `rows[][]` (text cells) | shape; cells that are numbers or code |
| `mermaid` | `source` (whole, translated labels) | node ids and edge count |
| `timeline` | `events[].label` | `lanes`, `from`, `to` (they are ids) |
| `array`, `grid`, `tree`, `graph` | `labels`/`caption` if present | everything else |

**Manifest** (`bundle.schema.json`): new optional `languages: ["en", "hi-Latn"]` = what every item of this bundle must
have (base + translations); new optional `text_language` (base of `tracks`, default `en`) and
`tracks[].translations: {"hi-Latn": {title, description, modules: [titles, same order and count]}}`.
`placement.module` keeps naming the module by its base-language title.

**`$file` for both languages:** unchanged mechanism; convention `editorial.md` + `editorial.hg.md`,
`statement.hg.md`, `explanation.hg.md` (or `.en.md` when the base is Hinglish). Gate 2 warns when a `*.hg.md` file is
the base's value or a `*.en.md` file sits under `translations["hi-Latn"]` (swapped files). `--pack` inlines both as
today. Not added: `$file` for a whole JSON block (it would need a JSON-typed `$json`; not worth a second mechanism).

**Variants:** `{{name}}` works in translations (substitution is recursive). Placeholder sets must match field by field.

**Images (with F8):** alt per language; one shared picture by default. `file_override` lets a language use its own
picture only when the picture has words in it (open question §9 Q7).

### 3.3 Gates (what the upload checks)

New module `packages/api/src/content-text.ts`, called from gate 2 (`ruleProblems` in `content-rules.ts`) and from gate
11; same rules ported to `scripts/content-validate.mjs` (the pair already duplicate rules, and a shared fixture test
keeps them equal). Gate name in the report: `language`.

The walker reads `$defs/text` from `CONTENT_SCHEMAS` at run time, so the list of text keys has one source (the schema)
and nothing is hand-copied into TypeScript.

| # | Check | Fields | Error / warning |
|---|---|---|---|
| L1 | Required languages: base + `translations` cover `manifest.languages` ∪ `REQUIRED_TEXT_LANGUAGES` | item | error: "translations.hi-Latn missing: this bundle needs English and Hinglish" |
| L2 | No translation in the base language; keys only `en`, `hi-Latn` | `translations` | error (schema + rule) |
| L3 | Completeness: every text path present and non-empty in the base is present and non-empty in each translation; arrays same length / same match keys; options same count | all text paths | error naming the path (`translations.hi-Latn.sections[3].qa[1].a missing`) |
| L4 | Markdown structure: same number of `##`/`###` headings (each language's own heading set for editorials and aptitude explanations, via the existing `checkEditorial` run with the translation's language); same `[[code-tabs]]` and `[[visual:id]]` multiset; same count of `> **Note:**`, tables, fenced blocks; fenced code byte-equal | Markdown fields | error for counts and markers; warning for a code block that differs (e.g. a translated comment) |
| L5 | Token parity: same multiset of numbers (`10^5`, `2·10^5`, `≤ 100`, `₹25000`), `{{placeholders}}`, inline code spans and URLs | statement, stem, options, constraints, formats, statement_rules, hints: error. Editorial, lesson body, captions: warning | |
| L6 | Length parity: translation words / base words in 0.75–1.6 | each Markdown field | warning outside; error below 0.5 ("looks cut short") |
| L7 | Editorial and lesson length targets per language: `editorial_length.target_words` (85% rule) and the lesson 800-word floor apply to each language | editorial, sections | error, as today |
| L8 | Not a copy: word 3-gram Jaccard (`shingles`, `jaccard` already in `content-rules.ts`) of translation vs base ≥ 0.85 on prose with ≥ 12 shingles | prose fields | error "not translated" |
| L9 | Script: Devanagari letters (U+0900–U+097F) in `hi-Latn` text | all | error "Hinglish is written in Latin script" |
| L10 | Reads as Hinglish: share of common Hindi function words (`hai, hain, ka, ki, ke, ko, se, me, mein, aur, nahi, kya, toh, ye, wo, karo, karte, hota, lekin, agar, jab, tab, pehle, phir, sabse`) in prose ≥ 8% | `hi-Latn` prose | warning |
| L11 | Simple English: mean sentence length ≤ 20 words; list of hard words with a simple one suggested (`utilize→use`, `facilitate→help`, `commence→start`, `subsequently→then`, `aforementioned`, `whereby`, `plethora`, `paradigm`); the same Hindi function words ≥ 3% | `en` prose | warning (reviewer decides) |
| L12 | Existing banned phrases (`CLICHES`) and problem-site links checked in every language | all | error, as today (already true: `checkCommon` stringifies the whole item) |
| L13 | Swapped `$file` names (`*.hg.md` under base, `*.en.md` under `hi-Latn`) | `$file` sources | warning |
| L14 | Duplicate check (gate 11) per language: each language's `mainText` against the bundle and the site's texts in that language (`#indexSite` adds `translations`) | title + statement/stem/body | as today: ≥ 0.85 error, 0.6–0.85 warning |

Gates 3–10 (runner) do not change: they run on the base item. The MCQ solver key is the base option text; L3 + L5 make
the translated options the same count and numbers, so the key holds in both.

**Text-only re-check (saves runner time):** `baseHash` = `contentHash` of the item without `translations`. When a new
version differs from the kept version only in `translations` (same `baseHash`), the worker copies `built` from
`content_items` and marks gates 3–10 "reused from version N" in the report, instead of running them again. Stored in
`content_items.built.baseHash` (jsonb, no column).

**Report:** each item gets `languages: ["en", "hi-Latn"]` and per-language word counts in its warnings.

### 3.4 Data model and migration

Migration `packages/store/migrations/0076_text_languages.sql` (or the next free number when built; F2–F8 may also add
migrations). Only `ALTER ... ADD COLUMN` with constant defaults (no rewrite on PG 11+); the CHECKs scan small tables.

> **Amended (F1-A4):** the file is `0079_text_languages.sql`, and the two `UPDATE … FROM content_items c` backfills
> below read `text_language` from the published item (`content_upload_items u` with `u.hash = c.published_hash`), not
> from `c.item`; `languages` is backfilled on both content tables.

```sql
-- Content in two languages (F1). The base columns keep the row's own language
-- (text_language); translations holds the same learner-visible text in the other.
ALTER TABLE practice_problems
  ADD COLUMN text_language text  NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  ADD COLUMN translations  jsonb NOT NULL DEFAULT '{}',
  ADD CONSTRAINT practice_problems_translations_ok CHECK (
    jsonb_typeof(translations) = 'object'
    AND (translations - ARRAY['en', 'hi-Latn']) = '{}'::jsonb
    AND NOT (translations ? text_language)
    AND length(translations::text) <= 1000000);
-- prep_lessons: the same two columns and CHECK, with length(translations::text) <= 450000
--   (one more body of at most 200,000 characters and its title; the base body keeps its own 200,000 CHECK).
-- prep_tracks: the same two columns and CHECK, <= 50000 (title, description).
ALTER TABLE prep_modules
  ADD COLUMN translations jsonb NOT NULL DEFAULT '{}',
  ADD CONSTRAINT prep_modules_translations_ok CHECK (
    jsonb_typeof(translations) = 'object'
    AND (translations - ARRAY['en', 'hi-Latn']) = '{}'::jsonb
    AND length(translations::text) <= 2000);                 -- {"hi-Latn": {"title": "..."}}
ALTER TABLE content_upload_items ADD COLUMN languages text[] NOT NULL DEFAULT '{}';
ALTER TABLE content_items        ADD COLUMN languages text[] NOT NULL DEFAULT '{}';
-- Rows published from a Hinglish upload say so (published_version, not state: a newer draft
-- may sit on top of the published version).
UPDATE practice_problems p SET text_language = 'hi-Latn' FROM content_items c
  WHERE c.org_id = p.org_id AND c.problem_id = p.id AND c.published_version IS NOT NULL
    AND c.item->>'text_language' = 'hi-Latn';
UPDATE prep_lessons l SET text_language = 'hi-Latn' FROM content_items c
  WHERE c.org_id = l.org_id AND c.lesson_id = l.id AND c.published_version IS NOT NULL
    AND c.item->>'text_language' = 'hi-Latn';
-- The aptitude starter's Hinglish item (apt-quant-ages-hinglish) is set by the starter pack
-- code on its next install (S11), not here: a slug alone is not proof across organisations.
```

No new policy and no new grant: the columns live on rows that already have RLS (a learner reads only published rows;
`content_*` stay staff-only). Not a new table, on purpose: a separate `content_texts` table would need its own learner
policy joined to the parent's `published`, which is easier to get wrong.

**Overlay shapes** (zod `.strict()` in `packages/core` or `packages/store`, checked on every write and read):

```ts
type TextLanguage = "en" | "hi-Latn";
interface ProblemText {            // practice_problems.translations[lang]
  title: string; editorial: string; hint: string;
  stem: string; inputFormat?: string; outputFormat?: string; constraints?: string;
  options?: string[];               // same length as question.options
  passage?: { title?: string; text: string };
  tests?: Record<string, string>;   // explanation by test id; only ids of tests with hidden: false
}
interface LessonText { title: string; body: string }               // prep_lessons.translations[lang]
interface TrackText  { title: string; description: string }        // prep_tracks.translations[lang]
interface ModuleText { title: string }                             // prep_modules.translations[lang]
```

The overlay never holds `correctIndex`, `expected`, a hidden test, a solution or a tolerance: the strict schema has no
such key, and the merge (§3.5) ignores test ids that are hidden even if one got in.

**Store changes:** `PracticeProblem`, `ProblemDraft` (`packages/store/src/practice-store.ts`) and the lesson / track /
module types in `prep-store.ts` gain `textLanguage` and `translations`; `saveLesson`, `saveTrack` (carries module
translations through a reorder), problem create/update write them. `ContentStore.finishItem` / `item` read and write
`languages`.

### 3.5 Publish: both languages through the existing projection

In `packages/api/src/content-publish.ts`:

1. `localizeItem(type, item, lang)`: copy the item and, by the `$defs/text` walk, put each translation value in place
   of the base value.
2. Run the existing `project(type, localized, built)` on it. This reuses `editorialText` (code tabs from the same
   references), `visualText` (dry-run table in that language), `lessonBody`, and MCQ `fill()` with the same solver
   `values`. Sample explanations come from the localized `test_plan` mapped to the gate ids `samples-<n>`
   (`content-gates.ts` line 179).
3. `textOf(projection)` takes the text fields out of the localized projection into `ProblemText` / `LessonText`; the
   quiz and hands-on children get their own.
4. `ProblemProjection` and `LessonProjection` gain `textLanguage` and `translations`. `projectionProblems()` checks
   every language (title ≤ 160, lesson body ≤ 200,000 per language, options count).
5. `ContentUploads.write()` / `#problem()` / `saveLesson` pass them; `#place()` writes track and module translations
   from the manifest.

The live row's base columns stay in the item's base language, so everything that reads them today (Sahayak, the old
practice site, the exam app, console lists, duplicate index) keeps working unchanged.

### 3.6 Required languages (policy)

`export const REQUIRED_TEXT_LANGUAGES: readonly TextLanguage[]` in `content-rules.ts`, same pattern as
`MCQ_IMAGES_PASS`. Recommended: `["en", "hi-Latn"]` once the samples are translated (slice S10), so no new upload can
reach Learn in one language. Until then `[]`, and a bundle opts in with `manifest.languages`. An item with only its base
language passes with the warning "only English: Learn shows English to every learner" while the constant is `[]`.
The manifest can only add requirements, never remove the server's.

> **Amended (F1-A1, F1-A2):** the constant lives in `content-text.ts` (PLAN D17), applies to the Learn types only, and
> a later version of an item published with fewer languages follows F1-A2 (warning unless the base text changed by
> more than 20%).

### 3.7 API routes and permissions

All learner routes are public reads or learner routes today; F1 adds one optional input and two outputs.

| Route | Change | Permission |
|---|---|---|
| `GET /practice/:site/problems/:problem` | query `textLang?: "en" \| "hi-Latn"`; response `textLanguage` (served), `textLanguages` (available) | unchanged (open) |
| `GET /practice/:site/lessons/:lesson` | same; quiz questions localized | unchanged (open) |
| `POST /practice/:site/lessons/:lesson/quiz` | body `textLang?`; `results[].answer` and `explanation` localized | unchanged (learner) |
| `GET /practice/:site/problems` | query `textLang?`; titles localized; per item `textLanguages` | unchanged |
| `GET /practice/:site/tracks`, `GET /practice/:site/tracks/:track` | query `textLang?`; track title, description, module and item titles localized | unchanged |
| `GET /practice-admin/content/uploads/:id` | item report `languages` | `exam:read_key` (unchanged) |
| `PATCH /practice-admin/problems/:id` | body `textLanguage?`, `translations?: {"<lang>": ProblemText \| null}` (null removes one); response includes both | the same staff write permission the route uses today; audit `practice.problem_edited` gains `{texts: ["hi-Latn"]}` |
| `PUT /practice-admin/lessons/:id` | same for `LessonText` | unchanged permission; audit as today |

Rules:
- Without `textLang` the base is served: old clients (the practice site with the flag off, the exam app) see no change.
- A language the item lacks falls back to the base; `textLanguage` says which was served, so the UI can say so.
- `textLang` is a zod enum: anything else is 400. Never read from `Accept-Language` (the URL alone decides, so caches key on it).

**The single seam (security):** `packages/api/src/text-language.ts` exports `localizeProblem(problem, want)` and
`localizeLesson(lesson, want)` → `{ value, served, available }`. `PracticeService.problem()` (`practice.ts` line 418)
calls it **first**, then runs its existing code on the localized row: `candidateQuestion()` strips the key, the
editorial stays `null` until solved / 3 fails / contest over. `PrepService.lesson()` and `takeLessonQuiz()` (`prep.ts`)
do the same before the Plus lock blanks the body. So every lock is the same code in both languages, never a second copy.
The merge copies only `ProblemText` keys, only into tests with `hidden: false`, and only `options` of the same length.

`npm run openapi` regenerates `docs/openapi.json`; client types in `packages/web/src/practice/client.ts` follow.

### 3.8 Learn UI

**State:** `useTextLang()` in `packages/web/src/learn/text.ts`, exposed on `LearnState` (`context.tsx`) as
`textLang` and `setTextLang`.

- Default from the UI language: `en → "en"`, `hg → "hi-Latn"`, `hi → "hi-Latn"` (no Devanagari content; §9 Q3).
- Remembered: `localStorage["parikshaa.learn.text"]` = `"en"` or `"hi-Latn"`, every read and write in try/catch like
  `HINGLISH_KEY`; without storage the choice lasts for the page.
- Changing the UI language in the ⋯ menu clears the remembered content choice, so content follows the new UI language
  until the learner picks again.

**Data:** `useProblem`, `useLesson`, `useProblems`, `useTrack`, `useTracks` (`data.tsx`) add `textLang` to the query key
and the call, with react-query `placeholderData: keepPreviousData`, so switching keeps the page and swaps the text
without a skeleton flash. `takeLessonQuiz` sends it.

**Control:** `TextLangSwitch` (new, `packages/web/src/learn/TextLang.tsx`, a few lines over the kit's `Seg`):
- `label` = `t(["Reading language", "Padhne ki bhasha", "पढ़ने की भाषा"])`; items `English`, `Hinglish`.
- Shown only when `textLanguages.length > 1`. When the served language is not the wanted one, one `.ln-faint` line
  instead: `["This is in English only for now.", "Ye abhi sirf English me hai.", "यह अभी केवल अंग्रेज़ी में है।"]`.
  **Amended (F1-A5):** only when the learner chose Hinglish explicitly, or once per session as a dismissible note;
  otherwise a quiet "English" pill.
- Content wrapper gets `lang`: `en` for English, `en-IN` for Hinglish (same as the shell's `LEARN_LANGS` for `hg`, so
  screen readers keep one voice).
- Focus stays on the Seg after a switch; no `aria-live` (the control itself is the feedback).

**Where it sits** (respects DESIGN-SYSTEM §7: the focus bar keeps only every-minute tools, so the switch goes in the
pane, not the bar):

| Page | File | Place |
|---|---|---|
| Lesson reader | `LearnLesson.tsx` | right of the eyebrow line (`ln-eyebrow`, minutes) above `ll-title`; on phone under the title |
| Problem workspace | `LearnWorkspace.tsx` | Problem pane `PaneHead`, right of the Statement / Editorial / Submissions tabs; on phone in the Problem tab's head. Code pane untouched (code is code) |
| SQL | `LearnSql.tsx` | same as the workspace |
| Aptitude set | `LearnAptitude.tsx` | `.qcard` head; the chosen option is kept by index across a switch |
| Sheet, problems bank, tracks | `LearnSheet.tsx`, `LearnProblems.tsx` | no switch; titles follow `textLang` |

Tokens and kit only (`Seg`, `.ln-faint`, `.ln-md`); no new colour, no Tailwind or shadcn. 40 px touch height on phone
comes from `Seg`. Every new word is a `Tri` (en, hg, hi).

**Mock first** (DESIGN-SYSTEM §11): add the switch to the mock's lesson, problem and aptitude screens
(`docs/learn/mock-v3/app/src/screens/problem.tsx` and the lesson/aptitude screens), shots at 1440/390 × dark/light, and
the owner looks before S7 ships.

### 3.9 Console

- **Bulk upload report** (`BulkUpload.tsx`): per item, language chips `EN` `HG` (`pill`); a missing required one is a
  dashed pill "HG missing" (no opacity, per DESIGN-SYSTEM §3); filter "Missing a language" next to All/Failed/Passed.
- **Problem editor** (`Practice.tsx` `ProblemEditor`) and **lesson form** (`PrepAdmin.tsx` `LessonForm`): a `Seg`
  "English | Hinglish" above the text fields switches which language's title, statement, editorial and hint are
  edited; the base is marked "(base)". The server answers structure errors (options count, unknown test id) with 400
  and the parity checks L4–L6 as warnings shown under the form. F6 (admin CRUD) builds on these routes.

### 3.10 Authoring side

- `docs/content/prompts/_shared-rules.md` rule 5 and every prompt: "write the item in simple English, then the
  `translations["hi-Latn"]` block in Hinglish, by the rules of CONTENT-FORMAT §2h"; numbers as digits; keep markers.
- `docs/content/INSTRUCTIONS.md`: checklist line per type; how to read the L-gate messages.
- `docs/content/CONTENT-FORMAT.md`: §2b (base language + translations), new §2h, §11 gate table gets the `language`
  gate, §12 row removed once stored.

---

## 4. Security considerations

1. **No second path to answer keys.** Localization happens before `candidateQuestion()` and before every editorial /
   Plus / contest lock, in one function; the overlay schema has no key-bearing field; the merge refuses hidden test
   ids and option arrays of another length. Tests assert each lock in both languages.
2. **Same rendering as today:** translations are Markdown rendered by `@parikshaa/brand/markdown` (elements, never
   HTML); `lang` attributes come from a fixed map, not from content.
3. **Bounded input:** `textLang` is an enum (400 otherwise); overlays are size-checked in SQL (`length(translations::text)`)
   and in the store; bundle limits stay (`BUNDLE_LIMITS`: 20 MiB file, 60 MiB unpacked); per-language lesson body
   ≤ 200,000.
4. **Row-level security unchanged:** new columns only on rows that already carry learner and staff policies; no new
   learner-readable table. `content_items` (which holds solutions) stays staff-only.
5. **Caching:** the language is in the URL, never in a header, so no cache can serve one language's page for another.
6. **Correctness as safety:** a translation that says a different constraint or number makes a fair problem unfair;
   L5 (numbers, placeholders) is an error on statements, stems, options and constraints.
7. **Plagiarism:** the duplicate check runs per language, so a translated copy of an outside problem is caught as
   readily as an English one, within the bank's own texts.
8. **Audit:** console text edits are audited (`practice.problem_edited` with the languages touched); uploads and
   publishes already are.
9. **Privacy:** the reading choice is a non-personal device setting in `localStorage`; nothing about the learner goes
   to the server beyond the query parameter.

---

## 5. Tests

| Kind | File | What |
|---|---|---|
| Unit (api) | `packages/api/src/content-text.test.ts` (new) | walker over `$defs/text` for all 4 Learn types; L1–L14 each with a passing and a failing case; arrays by `id`/`group`/`name`/`file`/index; Hinglish digits rule; Devanagari refused; copy detection; text-only re-check picks `built` from the kept version |
| Unit (api) | `content-publish.test.ts` (new or in `content-uploads.test.ts`) | `localizeItem` + `project` per language: editorial code tabs identical, dry-run table notes translated, MCQ `fill()` values in both, sample explanations by `samples-<n>`; overlay has no key / hidden data (fuzz: an overlay naming hidden ids is stripped) |
| Unit (api) | `content-bundle.test.ts` | `$file` inside `translations` resolved; hash changes when only a translation changes; swapped `.hg.md` warning |
| Unit (api) | `content-rules` cases in `content-gates.test.ts` / `content-dsa.test.ts` | translation editorial headings per language; 85% target per language |
| Schema drift | existing `scripts/content-schemas.mjs --check` test | regenerated `schemas.ts` equals docs |
| Offline validator | `packages/api/src/content-kit.test.ts` | a bilingual fixture gives the same errors offline and in the API; **all `content/samples` still pass `--no-run`** with `REQUIRED_TEXT_LANGUAGES = []` (backward compatibility) |
| Store | `packages/store/src/migrate.test.ts`, `practice-store.test.ts`, `prep-store.test.ts`, `content-store.test.ts` | migration applies; CHECK refuses an unknown key and a translation in the base language; save/read round trip; learner scope cannot read an unpublished row's translations; `languages` stored |
| Route | `packages/api/src/content-uploads.test.ts` (via `testing/harness.ts`) | bilingual bundle: report `languages`; missing Hinglish with `manifest.languages` fails with the message; publish; `GET /problems/:slug?textLang=hi-Latn` Hinglish stem/options/sample explanations, `?textLang=en` English, no param = base; editorial `null` in both until solved, then open in the asked language; hidden tests absent in both; Plus-locked lesson body `""` in both; quiz results localized; `textLang=xx` → 400; fallback when one language |
| Route (staff) | `practice-routes` / `prep-routes` tests | PATCH translations: options count mismatch 400; `null` removes; audit row has the languages |
| Web unit + axe | `packages/web/src/learn/TextLang.test.tsx` (new), `LearnLesson.test.tsx`, `LearnWorkspace.test.tsx`, `LearnAptitude.test.tsx`, `LearnSql.test.tsx`, `data.test.tsx`; `fake-api.tsx` learns `textLang` | default per UI language; remembered; cleared on UI language change; storage that throws; switch hidden with one language and the fallback line; refetch with the param; `lang` attribute; chosen aptitude option kept; axe 0 serious/critical in both content languages |
| Console unit + axe | `BulkUpload.test.tsx`, `Practice.test.tsx`, `PrepAdmin.test.tsx` | language chips and "missing" pill; filter; editor Seg edits the right language; warnings shown |
| E2E | `packages/e2e/tests/content-upload.spec.ts` (fixtures made bilingual), `learn-workspace.spec.ts`, `learn-study.spec.ts`, `learn-aptitude.spec.ts`, `language.spec.ts` | upload → publish → Learn lesson in Hinglish by default for UI `hg`; switch to English; reload keeps it; problem statement and editorial (after solve) in the chosen language; aptitude options switch |
| Visual | `packages/e2e/visual/learn.visual.ts` | lesson and problem with the switch, Hinglish content, 1440/390 × dark/light |
| A11y sweep | `packages/e2e/tests/accessibility.spec.ts` | lesson + workspace + aptitude in both content languages |
| Checks | root | `npm run check`, `npm run build:clients`, `npm run budget` (Learn chunk grows < 1 KB), `npm run openapi` |

---

## 6. Slices (build order; each one PR step, pushed, tracker + handoff updated)

Per CLAUDE.md: before S1, a "Plan: aage kya banega" entry in `docs/PREP-TRACKER.md` (what, why, blueprint section,
done-when); each slice changes its tracker rows and counts in the same PR, adds a Build log line, and updates
`docs/LEARN-HANDOFF.md`. S6 (mock) can run in parallel with S1–S5.

| # | Slice | Files | Done when |
|---|---|---|---|
| S1 | **Format and schema**: `translations` + `$defs/text` (+ `x-match`) for dsa, sql, mcq, lesson; manifest `languages`, `text_language`, `tracks[].translations`; CONTENT-FORMAT §2b, §2h, §11; `types.ts` | `docs/content/schema/*.json`, `docs/content/CONTENT-FORMAT.md`, `packages/api/src/content/schemas.ts` (regenerated), `packages/api/src/content/types.ts` | `node scripts/content-schemas.mjs --check` passes; every sample still passes `content-validate.mjs --no-run`; a bilingual fixture passes schema; one with a translation in the base language fails |
| S1b | Text defs for `project` and `system-design` | the two schemas | as S1 (can wait until their pages are planned) |
| S2 | **Language gate**: `content-text.ts` (walker, L1–L14), `REQUIRED_TEXT_LANGUAGES = []`, wiring in `ruleProblems` and gate 11, same rules in `scripts/content-validate.mjs` | `packages/api/src/content-text.ts`, `content-rules.ts`, `content-uploads.ts` (`#indexSite`), `scripts/content-validate.mjs` | unit tests for each rule; offline and API give the same report on the shared fixture; samples unchanged |
| S3 | **Storage**: migration 0076, store types and writes, `languages` on upload items and content items | `packages/store/migrations/0076_text_languages.sql`, `practice-store.ts`, `prep-store.ts`, `content-store.ts` | migrate + store tests incl. CHECKs and RLS; `npm run check` |
| S4 | **Publish both languages**: `localizeItem`, `textOf`, projections with translations, `projectionProblems` per language, tracks/modules, report `languages`, text-only re-check via `baseHash` | `content-publish.ts`, `content-uploads.ts`, `content-gates.ts` (reuse path) | route test: bilingual upload publishes overlays; a translation-only v2 skips the runner and says so |
| S5 | **Learner API**: `text-language.ts` seam; `textLang` on problem, lesson, quiz, problems, tracks; `textLanguage(s)` out; staff PATCH/PUT translations; openapi | `practice.ts`, `prep.ts`, `practice-routes.ts`, `prep-routes.ts`, `docs/openapi.json` | route tests incl. every lock in both languages and 400 on a bad value; old clients unchanged |
| S6 | **Mock + owner look**: switch on lesson, problem, aptitude screens in mock-v3; shots; `qa.mjs` and `a11y.mjs` 0 | `docs/learn/mock-v3/app/src/screens/*`, `docs/learn/DESIGN-SYSTEM.md` §8–§9 | owner says yes to the place and words |
| S7 | **Learn UI**: `useTextLang`, context, `TextLangSwitch`, data hooks, lesson, workspace, SQL, aptitude, titles in sheet and bank | `packages/web/src/learn/{text.ts,context.tsx,TextLang.tsx,data.tsx,LearnLesson.tsx,LearnWorkspace.tsx,LearnSql.tsx,LearnAptitude.tsx,LearnSheet.tsx,LearnProblems.tsx,fake-api.tsx}`, `packages/web/src/practice/client.ts` | web unit + axe green; `build:clients` + `budget` pass |
| S8 | **Console**: report chips + filter; editor language Seg | `BulkUpload.tsx/.css`, `Practice.tsx`, `PrepAdmin.tsx`, console client types | console tests + axe; budget |
| S9 | **E2E + visual**: bilingual fixtures, specs, baselines | `packages/e2e/tests/*.spec.ts`, `packages/e2e/visual/learn.visual.ts`, `packages/api/src/testing/content-fixtures.ts` | Chromium e2e green locally and in CI; new baselines approved |
| S10 | **Content and launch rule**: prompts and INSTRUCTIONS; translate the samples (Hinglish for the 59 English, English for the 2 Hinglish); then `REQUIRED_TEXT_LANGUAGES = ["en", "hi-Latn"]` | `docs/content/prompts/*`, `docs/content/INSTRUCTIONS.md`, `content/samples/**`, `content-rules.ts`, `scripts/content-validate.mjs` | `node scripts/content-validate.mjs content/samples` PASS with both required; owner's yes on the rule (§9 Q1) |
| S11 | **Later**: authored hint rung 1 by `replyIn`, revision cards, POTD and plan task titles, Ctrl+K search in both, starter packs | `sahayak.ts`, `prep.ts`, `LearnRevise.tsx`, `LearnPotd.tsx`, starter packs | per item, when it reaches the top |

---

## 7. Risks

1. **Review load doubles.** Machine checks catch missing, cut-short, untranslated and number-changed text, not a wrong
   explanation in fluent Hinglish. F6's review rule (premium read in full, public 1 in 10) now means reading two
   languages (§9 Q4).
2. **Heuristic noise.** L10/L11 (Hinglish share, simple English) will misfire on short or code-heavy text; they are
   warnings only, and skip fields under 12 shingles.
3. **Number parity false alarms** when a writer spells a number ("pehla", "double") or the list numbering differs; the
   prompts require digits and the counter ignores Markdown list markers.
4. **Version churn:** adding Hinglish to a published item needs a version bump (hash includes translations). The
   text-only re-check keeps it cheap; the published version stays live until the new one is published.
5. **Console edits vs uploads** (already true today): a console text edit is overwritten by the next publish of that
   slug from an upload. F6 should make the console edit `content_items` or warn.
6. **Snapshotted titles:** plan tasks and Sahayak history keep the text of the day they were made (S11).
7. **Starter packs stay English** (they are not uploads, and the upload refuses their slugs): Learn shows the fallback
   line on them until they are re-authored (§9 Q8).
8. **Migration numbers** may collide with F2–F8; take the next free number at build time.
9. **Bundle size:** two languages roughly double the text; a 50-item DSA bundle with long editorials stays well under
   20 MiB, but 600-item bundles of long lessons could reach the 60 MiB unpacked cap; keep 20–50 items per bundle (as
   CONTENT-FORMAT §3 already says).

---

## 8. What other features must follow (F1 contract)

- **F2 dry-run slider:** every caption or label it adds to `visual.data` is listed in `VISUAL_TEXT` and in the
  visual's `$defs/text`; frame count and state never differ by language.
- **F6 admin CRUD:** edits text per language through `translations`; runs the L-checks as warnings.
- **F8 images:** alt per language under `translations.<lang>.images[]` matched by `file`; `file_override` only if the
  owner allows pictures with words (§9 Q7).
- Any new learner-visible text field in any schema gets a `$defs/text` entry in the same PR.

---

## 9. Open questions for the owner

1. **Launch rule:** every new upload must have both English and Hinglish (recommended: yes, `REQUIRED_TEXT_LANGUAGES`
   both, from S10)? And the samples: translate all of them before launch (recommended) or let some stay one-language
   with the "English only for now" line?
2. **Base language:** write English first and Hinglish as the translation (recommended: duplicate checks, Sahayak and
   old clients read the base), or let each writer choose?
3. **Hindi (हिंदी) UI:** show Hinglish content by default (recommended) or English? Is Devanagari content wanted later
   (the format can add `hi` as a third key)?
4. **Review of the second language:** premium both read in full; public sampled 1 in 10 per language (recommended), or
   the second language only spot-checked?
5. **Code comments:** code identical in both languages (recommended, DESIGN-SYSTEM §9 "code code hi rehta hai"), or
   Hinglish comments allowed in editorial code blocks?
6. **Digits:** numbers always as digits in both languages (needed for the parity gate)?
7. **Pictures with words:** one picture per language allowed, or the rule "no words inside pictures, put them in the
   caption" (recommended)?
8. **Starter packs** (DSA starter, aptitude starter, CS fundamentals): re-author as bilingual bundle items (needs the
   slug rule relaxed for them), translate in code, or leave English?
9. **Sahayak:** reply in the content language the learner is reading (S11), or keep its own `replyIn` choice?
10. **Remembered choice:** per device (recommended now; no new learner column) or synced across devices?
11. **Simple English:** warnings only (recommended), or a hard limit (for example mean sentence length over 25 words
    fails)?
