# TP1 map: problem page, practice list, search, dashboard data (items 3, 7, 20, 22, 23, 25, 27, 43–45, 47–53)

Read-only map, 16 Dec 2026. Focus: **data / API / store** (map-learner.md covers the UI per item; this file does not repeat its UI notes, it adds the backend contract and corrects/extends where needed).

## 0. Base: read every line ref against origin/main

- Local `claude/learn-v2` HEAD `8bd0b85a` is **46 commits behind origin/main `ea947133`** (TP0 #152 + #153 missing: 0097, 0098, learn-config, LearnBanner…). All refs below are **origin/main** (snapshot extracted to `/tmp/claude-0/s/027256282925/scratchpad/tp1/main/`). Lanes must start from origin/main (or merge it first).
- **Migration numbers:** every number 0097–0109 is already reserved (TUF-PARITY-PLAN.md:192-208). TP1 owns only **0099 (catalog)** and **0100 (problem extras)**. Everything new below that needs DDL is placed in 0099 or 0100; nothing else is free (0101 badges, 0104 prefs, 0105 bug reports belong to TP2/TP5).
- **Migration-free admin control already exists:** `learn_settings.config` jsonb (0097, ≤64 KB, `normalizeLearnConfig` fills new keys from defaults, `core/src/learn-config.ts:168`; "a screen added later needs no migration"). Several TP1 admin knobs below go there, not into new tables.
- Frozen: contest files. Shared with contest/exam and therefore **additive-only**: `web/src/components/CodeEditor.tsx` (lazy-imported by `contest/ContestWorkspace.tsx:34-35` and exam `CodeAnswer.tsx`), `components/code-meta.ts` (contest:10), brand kit `Panes/PaneHead/FocusBar` (contest:4).

---

## 1. Problem page (#43, #44, #45, #47, #48, #49, #50)

### 1.1 What EXISTS (do not rebuild)

| Piece | Where |
|---|---|
| Problem detail API `GET /practice/:site/problems/:problem` (textLang, embeds, contest) | route `api/src/practice-routes.ts:394-412`; schema `problemView` `:71`; service `api/src/practice.ts:599-637` |
| `ProblemView` fields: slug, title, difficulty, tags, question (no key), editorial / editorialLocked, visuals, media, seo, acceptance, solvedBy, status, contest, textLanguage(s) | `practice.ts:620-636`; client type `web/src/practice/client.ts:58-81` |
| Editorial lock rule (solved, or `EDITORIAL_AFTER_FAILURES`=3 fails; shut while contest runs) — **reuse for peer solutions / follow-ups** | `practice.ts:679-683` `#editorialOpen` |
| Submissions (own), run, submit, comments (discussion, TP2) | `client.ts:428-492`; comments routes `practice-routes.ts:510,519`; staff hide `:809` |
| Tabs Problem / Editorial / Submissions(count) / My note, arrow keys | `web/src/learn/LearnWorkspace.tsx:524-595` (tabs array `:543-548`, `type Side` `:233`) |
| Statement: title, level badge, status, tags as badges, solvedBy · acceptance, EN/HG switch, examples, Hints | `LearnWorkspace.tsx:597-636`, examples `:638-700` |
| Hints: author's hint 1 free (`practice_problems.hint`, 0024), later rungs = Sahayak tutor (credits, AI "Soon") | UI `LearnWorkspace.tsx:730-826`; API `POST …/tutor/hint`; `api/src/sahayak.ts:40` credits, `:46` `authored`, `:378-382` hint 1 as written |
| Code pane: TL chip, language select, reset, CodeMirror, console tabs Testcase/Result, sample chips + custom input, Run/Submit + shortcuts, verdict with hidden test as verdict only | `LearnWorkspace.tsx:1022-1220`; `RunView :1252`, `VerdictView :1318`; hidden labels `LW.hiddenTestN :176` |
| Draft per problem on device (one key) | `LearnWorkspace.tsx:302-318` `draftKey/loadDraft/saveDraft` |
| SQL variant (schema, rows, compare; lazy chunk) — **#50/#53 learner ✅** | `LearnWorkspace.tsx:288-295`, `LearnSql.tsx`; list `LearnProblems.tsx:156 isSqlProblem` |
| Own share links (unlisted, not verified as accepted, 10/day) | `api/src/prep.ts:1447-1488` (`shareCode`, `myShares`, `sharedCode`); table `prep_code_shares` `store/migrations/0046_learn_v2.sql:21-32` |
| Focus timer API (start/stop/week) | `POST/GET /practice/:site/focus`, `client.ts:608-618` |
| AI "Soon" switch | `web/src/learn/data.tsx:422 useAiSoon`, `SoonTag` |

### 1.2 Content data that EXISTS but is NOT served (key finding)

The content item format already carries most problem extras; they are **dropped at publish** and kept only in `content_items.item`:
- `DsaItem`: `level` L0–L4, `hints[]` (all rungs), `approaches[]` (brute/better/optimal + time/space), `related[]` (similar slugs, **required**), `tags.companies[]` (`{name, source, verified:true}`), `tags.patterns[]`, `glossary[]`, `media[]` — `api/src/content/types.ts:121-147`; `SqlItem` same minus companies: `:159-176` (`related?` optional).
- `content-publish.ts:52-55` says it plainly: "Hint rungs after the first, revision cards, related links and company claims stay with the item in `content_items` until the platform has a place for them (CONTENT-FORMAT §12)". Only `hint: item.hints[0]` is projected (`:564`, `:584`); `tagsOf` flattens topics+patterns+extra into one `tags[]` (`:125`), so the pattern/topic distinction is lost.
- **Why the item cannot just be read at serve time:** `content_items` has ONE row per (org, namespace, slug) holding the **latest uploaded** version, which may be a newer **draft** than `published_version` (`store/migrations/0075_content_uploads.sql:67-97`; `content-store.ts:1040-1048` documents this). Serving extras from it would leak unpublished drafts. → extras must be **projected at publish** onto the live row.
- NOT in the format at all (schema `additionalProperties:false`, `api/src/content/schemas.ts:1262-1300`, generated by `scripts/content-schemas.mjs`): **predict-the-output MCQ (#45), doubts (#47), interview follow-ups (#47, only inside editorial prose today), fun facts (#47), problem video.**
- Translation overlay is a `z.strictObject` (`store/src/practice-store.ts:105-130`, `ProblemTextOverlay`: title, stem, formats, options, passage, editorial, hint, tests) → Hinglish extras need an `extras` key added there (jsonb `translations`, CHECK only limits keys `en|hi-Latn` and 1,000,000 chars, `0079_text_languages.sql:87-95` — no DDL needed for that part).

### 1.3 Proposal: 0100 = problem extras projection (justified: §1.2, the format carries them but the live row cannot)

```sql
-- 0100_problem_extras.sql   (SET LOCAL lock_timeout='5s'; ~4k rows, the CHECK scan is instant)
ALTER TABLE practice_problems
  ADD COLUMN level  text  CHECK (level IS NULL OR level IN ('L0','L1','L2','L3','L4')),
  ADD COLUMN extras jsonb NOT NULL DEFAULT '{}'
    CHECK (jsonb_typeof(extras) = 'object' AND octet_length(extras::text) <= 200000);
```
`extras` shape (zod in a new `core/src/problem-extras.ts`, shared API/console/web, `normalize*` like learn-config):
`{ hints: string[] (rung 1 = existing hint column, kept for sahayak.ts), approaches: {name,time,space,summary}[], related: string[] (slugs), topics: string[], patterns: string[], companies: {name,source}[] (content claims), predict: {input: string, options: string[4], answer: 0..3, why: string} | null, doubts: {q,a}[], followUps: {q, a?}[], facts: string[], video: {url:"https://…"} | null }`.
Hinglish: `translations['hi-Latn'].extras` with the same text fields (keys of answers hold across languages, like MCQ `options`).

Also in 0100 (TP1 engagement, nowhere else to put it — **seam decision**, see §6):
```sql
CREATE TABLE learn_reactions (            -- #40 lesson like + #48 problem like/dislike
  org_id text NOT NULL REFERENCES organisations(id), learner_id text NOT NULL REFERENCES learners(id),
  kind text NOT NULL CHECK (kind IN ('problem','lesson')), ref_id text NOT NULL,
  value smallint NOT NULL CHECK (value IN (-1, 1)), created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id, kind, ref_id));           -- + RLS tenant_isolation + learner-own write (0046 DO-loop pattern)
ALTER TABLE prep_code_shares                -- #43 peer solutions = opt-in listed shares of an ACCEPTED submission
  ADD COLUMN listed boolean NOT NULL DEFAULT false,
  ADD COLUMN submission_id text,            -- must point to a passed practice_submissions row when listed
  ADD COLUMN hidden_at timestamptz, ADD COLUMN hidden_by text;
CREATE INDEX prep_code_shares_listed_idx ON prep_code_shares (org_id, problem_id, created_at DESC) WHERE listed AND hidden_at IS NULL;
```
(Company `region` for #52 goes in 0099 or here; see §2.)

Publish change: `content-publish.ts:~555-584` (`problemOf` for dsa/sql) writes `level` + `extras` (+ overlay `extras` per translation) in the same transaction as the row. Schema change: `docs/content/schema/*dsa-problem*` + sql-problem add OPTIONAL `predict`, `doubts`, `follow_ups`, `facts`, `video` (format v1.2; existing bundles stay valid), gates in `content-rules.ts` (predict: 4 options, answer in range, `why` non-empty; text length caps), regenerate `schemas.ts`, CONTENT-FORMAT.md §4/§5/§12 update. Console editing of these = P29 form fields (console mapper). Bank-published problems (`POST /practice-admin/problems`) get extras only via P29 / a PATCH extension of `PATCH /practice-admin/problems/:id` (`practice-routes.ts:643`).

### 1.4 API changes per item

- **`problemView` additions** (`practice-routes.ts:71`, `practice.ts:620`, `client.ts:58`), all localized via `localizeProblem` (`api/src/content-view.ts:110-120`, add `extras` overlay):
  - `level: "L0".."L4" | null`; `companies: {slug,name}[]` = **the same `problemCompanies` map entry the list uses** (`api/src/prep-community.ts:187-209`, Plus rule: top `FREE_COMPANY_PROBLEMS` per company without Plus/Company Pass) — do NOT serve raw content claims to learners unless owner wants (claims are `verified` with a source, but list/filter use staff reports; two sources would disagree). Recommend: publish maps content claims to `prep_company_reports` rows? Needs `source IN ('staff','experience')` widened (`0021_prep_community.sql:52-66`) → keep claims in extras for console display only, learners see reports. **Decision for owner/seam.**
  - `hintCount: number` (extras.hints.length incl. rung 1) for the "Hints (n)" chip (#44).
  - `predict: {input, options} | null` — **without** `answer/why` (#45). Never while a contest runs (`#running`, `practice.ts:672`).
  - `doubts`, `facts`: served always. `followUps`: served always as questions; answers (`a`) only when `#editorialOpen` (spoiler rule = editorial's).
  - `similar: {slug,title,difficulty,status}[]` = extras.related resolved to **published** problems (drop unpublished/missing), else fallback top-5 sharing most `patternsOf(tags)` (`api/src/patterns.ts:37`), excluding solved? (no: keep, show status).
  - `approaches`: only when editorial open (it is solution content).
  - `video`: when editorial open (a solution video) — owner rule.
  - `reactions: {up: number|null, down: null, mine: -1|0|1}` — `up` through `socialProof(floor)` (`core/src/learn-config.ts:201`), dislike count never shown.
  - `isPotd: boolean` (today's `prep_potd` row = this problem; cheap: `prep.ts:648` already reads today's).
- **New routes:**
  - `POST /practice/:site/problems/:problem/predict {choice:0..3}` → `{correct, answer, why}`; LEARNER or OPEN (rate-limited like `visualDocs` `practice-routes.ts:271`), records nothing (or one row later for analytics), 403 `contest_running`.
  - `PUT /practice/:site/problems/:problem/reaction {value:-1|0|1}` (LEARNER; 0 = delete). Same for lessons `…/lessons/:lesson/reaction` (#40, other mapper).
  - `GET /practice/:site/problems/:problem/solutions?language=&before=<createdAt>&limit=20` (OPEN but 403 `editorial_locked` unless viewer's `#editorialOpen`; never during a running contest; signed-out → locked) → `{solutions:[{id, author: name|username, language, source, createdAt, up}] , next}`.
  - `POST /practice/:site/problems/:problem/solutions {submissionId}` (LEARNER): lists an own **passed** submission's code (copy into `prep_code_shares` with `listed=true`, `submission_id`); reuse `SHARES_PER_DAY` and contest guard from `prep.ts:1447-1458`. `DELETE …/solutions/:id` = existing `deleteShare` (`prep.ts:1472`).
  - Staff: `GET /practice-admin/solutions?problem=` + `PUT /practice-admin/solutions/:id {hidden}` (copy comments moderation `practice-routes.ts:778-828`, audit `prep.solution_hidden`). Role = existing `content:*`/Moderator later (TP2 roles).
- **Bug report (#48 bug):** no learner report table exists (only exam `feedback-routes.ts`, contest). TP5 owns 0105. TP1: either hide the button, or `mailto:` from a new `learn_settings.supportEmail` (config, no DDL). **Do not invent a table outside 0105.**
- **Timer (#48):** client stopwatch per problem on device; optional `POST /focus` (exists) when opened from a plan task. No API change.

### 1.5 Editor #49 (UI only, no API) — constraints for the builder
- Multiple code tabs: `draftKey` (`LearnWorkspace.tsx:302`) → `…draft.<slug>.<tab>` + an index key; old key migrates to tab 1. Submit/run use the active tab only (API unchanged: `client.run/submit` take source).
- Format: CodeMirror has no C++/Java/Python formatter; only "re-indent" (`indentSelection` from `@codemirror/commands`, already a dependency `CodeEditor.tsx:8`). Expose via a NEW optional prop (e.g. `onReady(view)`), never changing defaults (contest/exam share the file).
- Fullscreen: Fullscreen API on the code pane `section`, Esc exits; do not reuse contest `FullscreenOverlay`.
- Sample/Hidden panel: Sample = `question.samples` (exists `:1153-1170`); Hidden = after submit, from `Verdict` (`client.ts:150`) counts per test (hidden inputs never shown; `VerdictView :1318` already respects this).
- "Guide me" = Sahayak toggle (`openAi`), shown with `SoonTag` while `useAiSoon()` (faisla 4).
- Copy/save: copy = clipboard; "save" = the draft already autosaves (`LW.saved` status `:1196`) → no extra button needed.

---

## 2. Practice list (#51, #52, #53) and hard-coded pattern lists

### 2.1 EXISTS
- `GET /practice/:site/problems` → whole catalogue as briefs (`practice-routes.ts:375-392`, `practice.ts:531-563`; briefs are a few hundred bytes each, `store/src/practice-store.ts:799-809`). Item: slug, title, difficulty, tags, **patterns** (`patternsOf`), **companies** (Plus-filtered), kind, languages, acceptance, solvedBy, status (`practice-routes.ts:56`, `client.ts:39-56`).
- UI filters (text, level Seg, status, topic chips, pattern select, company select), random unsolved, 50/page "show more", SQL mode: `web/src/learn/LearnProblems.tsx:158-469` (`filterProblems :189`, state `:220-226`, no URL params).
- Companies: `GET /practice/:site/companies` (`prep-community-routes.ts:218`) → `CompanyCard {slug,name,problems(180 d),experiences,logo}` (`client.ts:1348-1356`); `useCompanies` `data.tsx:444`; company page with per-problem `times` (`GET /companies/:company?window=`).
- Admin ✅: companies + reports + logo (`/practice-admin/companies*`, `prep-community-routes.ts:584+`; console `PrepAdmin.tsx`).

### 2.2 Hard-coded (must become admin-controlled)
- **`PATTERNS`** — 17 names + tag-word lists, `api/src/patterns.ts:9-27`; used by list (`practice.ts:554`), `patternCounts :44`, `prep-roles.ts:26`. Proposal (no DDL): `learn_settings.config.patterns: {name, words[]}[]` with `DEFAULT = PATTERNS` via `normalizeLearnConfig`; `patternsOf(tags, patterns)` takes the list; `practice.problems()` reads config (already cached for `GET /learn-config`). Plus: with 0100, `extras.patterns` (authored `tags.patterns`) wins over word matching when present.
- Level words easy/medium/hard (`text.ts:157-159`, `LearnProblems.tsx:99`): owner wants own level names → `learn_settings.config.levelNames: {easy, medium, hard}` (English UI only per 16 Dec; ≤24 chars each; default "Easy/Medium/Hard"; TUF's names banned by `feature-names.test.ts`).
- Company region: `prep_companies` (`0021_prep_community.sql:9-18`) has no region → `ALTER TABLE prep_companies ADD COLUMN region text NOT NULL DEFAULT 'global' CHECK (region IN ('global','india'))` in 0099 (catalog-adjacent) or 0100; console company form field; `CompanyCard.region`. Without it, drop the Global/Indian toggle.

### 2.3 API gaps for the 3 views
- **By company:** client-side from `companies[]` (exists). **By pattern:** client-side from `patterns[]` (exists). **Most asked:** needs a number → add `asked: number` to `ProblemListItem` = sum of 180-day report `times` over the companies this learner may see. Compute inside `problemCompanies` (`prep-community.ts:199-206` already builds `asked` per company) → change `ProblemCompanies` type (`practice.ts:377`) to return `{companies, asked}` per problem. Free users: count only visible links (no leak of locked ones).
- Top companies panel (#52): `GET /companies` (`prep-community.ts:275-293`) returns companies **ordered by name** (store `prep-community-store.ts:323`), with `problems` = distinct published problems reported in 180 d. Panel sorts client-side by `problems` desc; add `region`; pagination client-side (list is small). **Perf trap:** `companies()` reads `this.#practice.problemsByIds` (whole problems with questions/tests, the 75 MB pattern) only to test `published` → switch to `problemBriefsByIds` (as `problemCompanies` does, `:191`) before the panel puts this on every practice page load.
- Progress card on list: from `GET /progress` (§4 #27).
- URL params (`?view=&topic=&company=&pattern=`) needed for #25 links (`LearnProblems.tsx` state-only today).
- #53 SQL list: ✅; only inherits view/URL changes; SQL has no companies column in reference.

---

## 3. Global search (#3)

### 3.1 EXISTS
- Ctrl/⌘+K dialog over **screens only**: key handler `web/src/learn/LearnApp.tsx:276`, `findScreens :1029-1033` (searches all three Tri slots — simplify with English-only S0), `SearchDialog :1035+`, mounted `:411`.
- No search API anywhere for Learn (route list from `docs/openapi.json` checked); only staff `/candidates/search` (`invitation-routes.ts:191`, ILIKE). **No Postgres extension is used by any migration** (no pg_trgm/unaccent); Postgres 16 in CI/compose.
- Client already holds every problem brief once `useProblems` loads (practice pages), but Aaj/lesson pages do not; lessons/tracks/catalog nodes are not all client-side.

### 3.2 Proposal: `GET /practice/:site/search`
```
GET /practice/:site/search?q=<1..80 chars>&types=problem,lesson,course,topic,company&limit=8
security: OPEN (maybeLearner for status); rate limit 60/min/IP (RateLimiter like visualDocs, practice-routes.ts:271); cache-control: private, max-age=30
200 { q, groups: [
  { type:"course",  items:[{ slug, title, kind:"course"|"sheet"|"roadmap", path }] },        -- catalog 0099 nodes (published), else prep_tracks
  { type:"lesson",  items:[{ slug, title, minutes, path:"lessons/<slug>" }] },
  { type:"problem", items:[{ slug, title, difficulty, kind:"code"|"sql"|"mcq", status, path:"problems/<slug>" }] },
  { type:"topic",   items:[{ name, problems: n, path:"practice?topic=<tag>" }] },              -- distinct tags/patterns
  { type:"company", items:[{ slug, name, problems: n, path:"companies/<slug>" }] } ] }
```
- Matching (no extension needed at this size: ~4k problems, a few hundred lessons): per type one query, `ORDER BY rank LIMIT limit` where
  `rank = (lower(title) = lower($q))*4 + (lower(title) LIKE lower($q)||'%')*2 + ts_rank(to_tsvector('simple', title || ' ' || coalesce(translations->'hi-Latn'->>'title','')), websearch_to_tsquery('simple', $q))`, filter `title ILIKE '%'||$q||'%' OR <tsvector> @@ <tsquery> OR $q = ANY(tags)`. `'simple'` config: no stemming, works the same for English and Hinglish. Escape `%`/`_` in `$q`.
- Index: optional, in 0100: `CREATE INDEX practice_problems_search_idx ON practice_problems USING gin (to_tsvector('simple', title || ' ' || coalesce(translations->'hi-Latn'->>'title','')))` (immutable: explicit regconfig, `->>` ops) and the same on `prep_lessons`. Not `CONCURRENTLY` (migrate runs one transaction per file); table is small, lock is brief under `lock_timeout 5s`. pg_trgm only if the owner wants typo tolerance AND the migrate role may `CREATE EXTENSION` on staging/prod (unverified → do not depend on it).
- Rules: learner scope (RLS shows published only); lessons' **titles** are searchable even when premium (body stays locked at open); problems only in contests are never returned; **types whose screen is `off` in learn_settings are dropped** (e.g. `companies` off by default → no company group; problems still allowed because `problems/<slug>` is routable in launch mode, `launch.ts:59`); results in the reading language when `textLang` given (reuse `TitleCache` `practice.ts:396,417`).
- Client: `client.search(q, types)` + `useSearch(q)` (debounced 200 ms, `useLearnQuery`, `keepPreviousData`); empty query → screens as now; offline → screens only + note.
- Streak flame part of #3: `home.streak` exists (`client.ts:1127`); UI only.

---

## 4. Dashboard (#7, #20, #22, #23, #25, #27)

| # | EXISTS | Gap → proposal |
|---|---|---|
| **#7 POTD card + countdown** | API `GET /practice/:site/potd` (`prep-routes.ts:1007-1035`, `prep.ts:1326`), `home.potd` (`prep-routes.ts:154,164`: slug,title,difficulty,solved,solvedThatDay); page `LearnPotd.tsx` (comment `:25-27` "Not shown: countdown…solved today"; `ends` text `:36`); Aaj rail agenda row `Aaj.tsx:418-424`; console schedule ✅ `PrepAdmin.tsx:465-520` via `GET/PUT /practice-admin/potd(/:day)` (`prep-routes.ts:1184-1216`, −30…+60 days, audit `prep.potd_set`); console nav `learn-nav.ts:46`. | Countdown = client-side to next IST midnight (`istDay`, `Aaj.tsx`), no API. Card must respect config `potd` screen state (off by default, `learn-config.ts` LAUNCH_ON). Optional API: `potd.solvedToday: number|null` (count of learners whose first pass of today's POTD is today, through `socialProof`). Console gap: bulk fill ("next 30 days from a list/pattern, skip filled days") = new `POST /practice-admin/potd/fill {from, days, problemIds[]}`; empty-day warning in console. |
| **#20 Greeting** | `Aaj.tsx:45 greeting(hour)` (device hour), words `text.ts:128-130`; used `Aaj.tsx:163`, `LearnCourse.tsx:694`. | Add late-night band (0–4 h) + one sub-line; use IST hour (site is India) or device — pick one. No API. |
| **#22 Pin subjects** | Device "follow one course": `courses.ts` `rememberCourse/pickCourse` (via `flag.ts` deviceStore); `home.continue` (`client.ts:1135-1141`). | Device list now (no prefs table until 0104/TP5). Pinnable items = catalog nodes (0099) with a `pinnable` flag + admin default pins (catalog mapper); no new API in TP1 beyond catalog. |
| **#23 Promo cards (real counts + floor)** | `socialProofFloor` (default 50, `learn-config.ts:109`; `socialProof()` `:201`); announcements 0098 = one-line banner only (`0098_learn_announcements.sql`, `core/src/learn-announcement.ts:25-62`, `LearnBanner.tsx`). | **No DDL:** add `learn_settings.config.promos: {id, enabled, screen: LearnScreenId (card hidden if that screen is off), title, body, cta:{label, to}, count: "plans"|"learners"|"problemsSolved"|null}[]` (English UI copy, ≤6 cards). New OPEN cached route `GET /practice/:site/counts` → `{learners, plans, solvedTotal, problems, lessons}` each `socialProof(n, config)` server-side (null below floor; never fake, never avatars). Store: 4 `count(*)` queries (learners, prep_plans, practice_submissions passed distinct, published rows), cached 5 min per org. (0098 already shipped on staging → extending its table would need a new number; config is the right home.) |
| **#25 Popular topics** | Topic chips + counts on list (`LearnProblems.tsx:227,384-392`); lessons have `est_minutes` (`0019_prep.sql:23`); tracks/modules. | Data: per topic `{name, problems, lessons?, minutes?, solvedLast30d}`. Proposal: `learn_settings.config.popularTopics: {tag, label}[]` (admin-curated order; empty → computed). Add to `GET /counts` or new `GET /practice/:site/topics` → for each tag/pattern: published problem count + popularity (accepted submissions in 30 d, one `GROUP BY unnest(tags)` query) + sum of minutes from catalog nodes when 0099 exists. Link `practice?topic=` needs URL params (§2.3). |
| **#27 Level-wise donut** | **`GET /practice/:site/progress` already returns `solved` and `available` as `{easy, medium, hard, total}`** (`practice.ts:938-967`, `client.ts:197-213`) — **but Learn has no `useProgress` hook** (`data.tsx` hooks list `:186-456`). Kit has `Ring`/`Meter`, no multi-segment donut (map-learner). | Add `useProgress` (signed in). Caveat: `available` counts **every published problem incl. MCQ and lesson-quiz/hands-on children and SQL** (`problemBriefs`, no kind filter) → add `bySubject: {dsa, sql, mcq}: {solved, available}` (split on `kind` + `languages.includes('sql')`) so the donut can show DSA only and a per-subject carousel. Level names from `config.levelNames` (§2.2). Optional finer split by `level` L0–L4 once 0100 projects it. |

---

## 5. Admin control summary (owner rule: everything from console)

| Knob | Home | DDL? |
|---|---|---|
| Patterns list, level names, promo cards, popular topics order, support email, search types on/off (implicitly by screens) | `learn_settings.config` (0097, `core/src/learn-config.ts`) + console `LearnSettings.tsx` | none |
| Problem extras (predict, doubts, follow-ups, facts, similar, hints, video, level, approaches) | content item format v1.2 → publish → `practice_problems.extras/level` (0100); console P29 form | 0100 |
| Peer solution moderation | `prep_code_shares.listed/hidden_at` (0100) + `/practice-admin/solutions` | 0100 |
| Company region | `prep_companies.region` (0099 or 0100) + PrepAdmin company form | yes |
| POTD schedule | exists (PrepAdmin) + bulk fill route | none |

## 6. Decisions to surface (seam/owner)
1. Putting `learn_reactions` + peer-solution columns + company region into **0100** (all numbers reserved; plan says 0100 only "if format cannot carry extras" — §1.2 shows the live row cannot, so 0100 is needed anyway).
2. Authored hints 2..n: free (TUF-like accordion) vs today's tutor ladder with credits (`sahayak.ts:40,275`). With AI "Soon" (faisla 4), recommend: authored hints all free; tutor ladder only for AI hints later.
3. Problem companies to learners: staff reports only (today, Plus-filtered) vs also content `tags.companies` claims.
4. Peer solutions privacy: opt-in per solution, display name vs username; under-18 (DPDP) — same caution as public profile → may defer listing to TP2 with discussion (#42).
5. Bug button in TP1: hide vs mailto (table is 0105/TP5).
6. Donut/level names: keep Easy/Medium/Hard default; `levelNames` lets owner rename.
