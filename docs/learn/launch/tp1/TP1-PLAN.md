# TP1 build plan: core learning loop (parallel lanes, worktrees, max 2 agents)

Planner output, 16 Dec 2026. This file is read-only planning; it is not in the repo. Inputs: map-catalog.md, map-learner.md, map-english.md,
map-console.md, map-problem.md (same folder), TUF-PARITY-PLAN.md §2/§4 TP1, NEXT-UI.md P17/P26/P28/P29 (rows 115-128),
PREP-TRACKER Faisle "Platform ki bhasha" (line 324, 16 Dec), LEARN-HANDOFF §5 bullet "16 Dec ~04:45".
All `file:line` refs are against **origin/main `ea947133`** (snapshot: `/tmp/claude-0/s/027256282925/scratchpad/tp1/main/`).

## 0. Ground rules for every lane (read first)

1. **Base:** `claude/learn-v2` (8bd0b85a) is 46 commits behind origin/main and does NOT contain TP0 #152 (4f1f3caf) or #153 (ea947133).
   Coordinator step C0 (below) merges origin/main into `claude/learn-v2` (normal merge, no force-push). Then everything branches from there.
   **No lane may rebuild TP0 pieces:** `core/src/learn-config.ts` (+`socialProofFloor` :84/:109, `socialProof()` ~:201, `normalizeLearnConfig` :168),
   `core/src/learn-announcement.ts`, `store/src/learn-settings-store.ts`, `learn-announcement-store.ts`, `api/src/learn-settings*.ts`,
   `learn-announcement*.ts`, `web/src/learn/LearnBanner.tsx`, `SoonPage` (`LearnCourse.tsx:813`), `useLearnConfig` (`data.tsx:282`),
   `navScreens(config)` (`screens.ts`), console `LearnSettings.tsx`, `LearnAnnouncements.tsx`, `learn-nav.ts`, kit/tokens/unslop.
2. **Language (owner 16 Dec):** all chrome (Learn + console: menus, buttons, labels, messages, errors, empty states, admin labels) is **English only**:
   write plain strings, no new `Tri` (after S0 `Tri` is a 1-tuple). Content (lesson, problem, editorial, quiz, catalog titles/about/FAQ, problem extras)
   is **English + Hinglish (`hi-Latn`) only**, stored as `text_language` + `translations` jsonb (0079 shape, `0079_text_languages.sql:110-128`),
   rendered inside `data-content` + `lang` wrappers with `TextLangSwitch`. No Devanagari anywhere new. "Missing language" flags = Hinglish only, content only.
3. **Brand:** pattern from TUF-STUDY-DEC only. No TUF name/logo/copy/colour/feature names (`feature-names.test.ts` must pass). Our names: "Focus mode",
   "List", "My plan", "Notes", "Report a mistake", "Easy/Medium/Hard" (admin-renamable), never "Zen", "Basic/Core/Pro" triplet, NoteSpace etc.
   Design source of truth: `docs/learn/DESIGN-SYSTEM.md` + mock `docs/learn/mock-v3/app` (RoadmapBody `screens/learn.tsx:145-300`, SheetBody
   `screens/practice.tsx:338`, LessonBody `screens/lesson.tsx:13`, admin `admin/a-content.tsx`, `akit.tsx` Toolbar :171 / Pager :191). No Tailwind/shadcn;
   21st.dev only via `21st get` read + rebuild in our kit (CLAUDE.md).
4. **Every new screen/section:** phone ≤860 px (`PHONE_QUERY`, `brand/kit.tsx:126`: tables → labelled cards, panes → tabs, rails stack), the 5 states
   (first-time, empty, loading skeleton, error "nothing lost" + retry, offline), signed-out variant, axe WCAG 2.2 AA 0 serious/critical in both themes,
   keyboard path, reduced motion. Social proof only real, hidden below `socialProofFloor` (server-side, via `socialProof()`).
5. **Admin control:** every new section is switchable from the console (screen state in `learn_settings`, a catalog node `published`/meta flag, or a
   `learn_settings.config` key). No new hard-coded catalog/copy lists.
6. **Contest files frozen** for this plan: do not edit `web/src/contest/*` or console `Contest*` (handoff says the freeze was lifted, but nothing in TP1 needs
   them). `components/CodeEditor.tsx`, `components/code-meta.ts`, brand `Panes/PaneHead/FocusBar` are shared with contest/exam: **additive optional props only**.
7. **Migrations:** TP1 owns only **0099** and **0100** (0097-0109 reserved, TUF-PARITY-PLAN:192-208). Both are written ONCE in S0 and frozen; a lane that
   needs DDL stops and asks the coordinator (who amends the seam before any PR reaches main). After a migration is on main/staging it can never be edited.
8. **Shared hub files** (only S0 and the coordinator edit them; lanes append only inside their own pre-made marker block, e.g.
   `// ---- TP1 L2a ----` … `// ---- end L2a ----`, created empty by S0c):
   `api/src/server.ts`, `api/src/assemble.ts`, `api/src/openapi.ts`, `api/src/schemas.ts`, `store/src/index.ts`, `core/src/index.ts`,
   `core/src/learn-config.ts`, `web/src/practice/client.ts`, `web/src/learn/data.tsx`, `web/src/learn/fake-api.tsx`, `web/src/learn/LearnApp.tsx`,
   `web/src/learn/screens.ts`, `web/src/learn/launch.ts`, `web/src/learn/text.ts`, `console/src/api.ts`, `console/src/learn-nav.ts`,
   `console/src/components/Practice.tsx`, `console/src/components/actions.ts`, `e2e/tests/learn-day.ts`.
   Generated/aggregate files: `docs/openapi.json` (each lane runs `npm run openapi`; on merge conflict the coordinator regenerates),
   `bundle-budget.json` (lanes change only their own lines and say why in the commit message), `package.json`/`package-lock.json` (no new deps
   expected; any dep needs the coordinator's ok).
9. **Checks before every push:** `npm run check`; web/console change → `npm run build:clients && npm run budget`; route/schema change → `npm run openapi`.
   On the 4-CPU box run the full check under a lock so two agents never run it at once:
   `flock /tmp/tp1-check.lock npm run check`. While developing run only the touched workspace's vitest files.
10. **Lane loop:** build → 2 reviews (code-review + a11y/design review vs mock) → fix → push. Push after every slice (autosave hooks exist, but push
    explicitly). Commit trailer per session reminder. PNG baselines are NOT regenerated by lanes; lanes list the shots they changed.

## 1. Coordinator steps before S0 (C0)

- `git fetch origin '+refs/heads/*:refs/remotes/origin/*'`; on `claude/learn-v2`: `git merge origin/main` (resolve docs only; expect clean),
  `npm ci`, `npm run check`, push. Now learn-v2 = main (ea947133) + docs.
- Worktrees: `/home/user/wt/tp1-<lane>`; branches `claude/tp1-<lane>`; integration `claude/tp1-int`.
- Tracker (same PR as code later, but the Plan entry now, CLAUDE.md step 1): under "Plan: aage kya banega" extend row TP (line 553) with the
  TP1 lane list below + Done criterion; LEARN-HANDOFF §3 task list: T17.TP1 sub-tasks S0, L1…L7.
- Faisle to record now (coordinator, with the defaults of §10): catalog text shape = content shape (en + hi-Latn), announcements English-only,
  promos/patterns/level names in `learn_settings.config` (deviation from TUF-PARITY "Promo CMS 0098 ka hissa"), 0100 justified (live-row
  projection, §S0b), peer-solution listing off by default, video embed allow-list default.

## 2. Wave schedule (max 2 agents at once)

| Wave | Slot A | Slot B | Why this pairing |
|---|---|---|---|
| W0 | **S0a** English-only (Learn + console + announcements) | **S0b** contract: 0099 + 0100, core types, store skeletons, API routes typed + stubs, clients, fakes, format v1.2 schema | disjoint files (S0b touches web only in client.ts/data.tsx/fake-api.tsx/new fixtures; S0a does not touch those except trivially, see S0a) |
| W0' | **S0c** glue on `claude/tp1-seam` (one agent; merges S0a then S0b, rewires shared web/console hubs) | (optional) L1 may start on top of `claude/tp1-s0b` (its files are untouched by S0c) | S0c is short (~½ day) |
| W1 | **L1** catalog store/API real impl + console Catalog builder | **L2a** hub tabs, roadmap timeline, courses + course page from catalog, card meta, headline counts, delete constants | catalog end to end first: it is the TP1 Done criterion |
| W2 | **L2b** sheet page (#32-#38) | **L6** console content manager P17 + P26 + P29a-lite JSON editor | owner can build+publish a sheet after W2 → early PR-A |
| W3 | **L4a** problem extras backend (publish projection, gates, problem view, predict, reactions, peer-solution API) | **L3** lesson player (3 panes, video, TOC + % read, like, prev/next) | L3 consumes L4a's reaction route via S0 contract + fakes |
| W4 | **L4b** problem page UI + editor (#43-#49) | **L7** console Form editor (extras/lesson/MCQ) + peer-solution moderation + P28 if O28 live | both consume L4a |
| W5 | **L5a** dashboard (#7, #20, #22, #23, #25, #27) + counts/topics API + console promos/topics/patterns | **L5b** practice 3 views + companies panel (#51-#53) + global search API/UI (#3) + POTD bulk fill + company region | last: least on the Done path |

Integration: after each lane passes review, the coordinator merges it into `claude/tp1-int` (from `claude/tp1-seam`) and runs the full checks.
**PR-A** (seam + W1 + W2) to main once green (gives the owner catalog + sheet + content manager early, shrinks the visual diff; 0099/0100 ship here and
are frozen from then). **PR-B** (W3-W5) at the end. Each PR: label `visual-update`, CI → coordinator reviews/commits baselines → CI green → merge
(faisla 9) → Deploy API (VM SSH may time out: re-dispatch) → staging smoke.

---

## 3. S0: the seam (`claude/tp1-seam`)

### S0a: English-only UI (branch `claude/tp1-en`, worktree `/home/user/wt/tp1-en`)

Goal: chrome English only, content switch EN/Hinglish only, no rendered change for English (Learn baselines unchanged except as noted).
Owned files: every non-test `web/src/learn/*.ts(x)` for the codemod (EXCEPT `data.tsx`, `fake-api.tsx` → S0b), `web/src/learn/*.test.ts(x)` listed below,
`console/src/language.ts` (delete), `console/src/hindi.ts` (delete), `console/src/App.tsx`, `console/src/App.test.tsx`, `console/src/components/Practice.tsx`
(only the `t` prop lines 73-91), `core/src/learn-announcement.ts`(+test), `api/src/learn-announcements.test.ts`, `console/src/components/LearnAnnouncements.tsx`(+test),
`web/src/learn/LearnBanner.tsx`(+test), `e2e/screenshots/college.shots.ts`, `bundle-budget.json` (remove `"hindi-*.js"` :143; tighten Learn lines after budget).

Checklist:
- [ ] `screens.ts:32` `export type Tri = readonly [en: string];` keep `t()`/`pick()` so call sites compile; `text.ts:20-29` `LearnLang = "en"`,
      `pick = (tri) => tri[0]`, rewrite the doc comment (16 Dec rule); `context.tsx:3,9` narrow `lang`.
- [ ] Codemod (script in scratch, not committed): `[en, hg, hi]` → `[en]` only for Tris (3rd slot Devanagari, or the listed non-Devanagari Tris:
      `CodeRun.tsx:94`, `LearnAptitude.tsx:130,134,135`, `LearnPlan.tsx:42`, `LearnWorkspace.tsx:138,199`, `TextLang.tsx:24,25`, `courses.ts:186,187`,
      `screens.ts:77`). **Skip the 9 non-Tri id arrays:** `LearnApp.tsx:145`, `LearnAptitude.tsx:138`, `LearnPlan.tsx:212`, `LearnSheet.tsx:90`,
      `LearnWorkspace.tsx:472`, `data.tsx:152`, `launch.ts:61`, `visuals.tsx:217,285`. ~1,070 Tris, ~94 KB raw removed. Typecheck catches misses.
- [ ] Delete dead branches (TS flags them once `LearnLang = "en"`): `Aaj.tsx:9,32-42` (`HINGLISH_DAYS`, `LOCALE`, `longDay/shortDay(lang)`, uses :140,:297,:374),
      `LearnPotd.tsx:8,67-68,157`, `LearnMine.tsx:12,155,158`, `LearnPlan.tsx:13,219-221,228,1015`, `LearnWorkspace.tsx:742` (`hint(slug,"en")`), `:873`
      (`en-IN`), `LearnAptitude.tsx:745,748`, `LearnCourse.tsx:674`, `LearnSahayak.tsx:304` (`replyIn "en"`), `:429`.
- [ ] `LearnApp.tsx:1027-1033` `findScreens`: search `t(title)`, `t(desc)`, id only.
- [ ] Tests: `LearnApp.test.tsx:95-107,275-277,308-313`; `courses.test.ts:108-112` (English + Hinglish, no Devanagari); `launch-course.test.ts:34-36`;
      `Aaj.test.tsx:13,60-62`; `LearnSahayak.test.tsx:80,148-151`; `CodeRun.test.tsx:509`. KEEP the tests that set `parikshaa.language=hi` and assert
      English (Aaj.test:217, LearnApp.test:318, LearnMine.test:270, LearnPlan.test:367, LearnRevise.test:171, LearnSql.test:292, LearnWorkspace.test:674).
      `launch-course.ts`/`courses.ts` titles: drop Devanagari, keep `[en]` (L2a later replaces them with catalog data).
- [ ] Console English-only: delete `language.ts`, `hindi.ts`; `App.tsx:241` drop `useConsoleLanguage`, inline the ~10 `t(...)` phrases, remove toggle
      `:660-668` (+ `.language-switch` CSS if console-only), `:1021` stop passing `t`; `Practice.tsx:73-91` drop `t` prop; one-time
      `localStorage.removeItem("parikshaa.console.language")` in `main.tsx` or App mount; `App.test.tsx:590-600,1121-1131` → "a stored `hi` is ignored,
      console stays English"; `college.shots.ts:177-199` drop the Hindi step. Leave `QuestionFields.tsx:343-358` (exam content translations) and
      `SignIn.tsx:100,104` (owner question §10 Q6).
- [ ] Announcements English-only (no migration; 0098 jsonb keeps `{en,hg,hi}`, old rows load): core accept missing `hg`/`hi` (default ""), English
      required, delete `missingLanguages` (:144-146) and make `announcementIn` (:177-180) return `en`; console `LearnAnnouncements.tsx` one "Words" + one
      "Link words" input, remove pills `:197-203`, copy `:119`, inputs `:245-256`; `LearnBanner.tsx:43,67-68` always `en`, `lang="en"`. Tests: core
      `learn-announcement.test.ts:65-67,99-100`; console test `:24,74-125,150-159,180`; banner test `:101-123`; api test `:35,64-69,82` only if input schema
      changes (then `npm run openapi`).
- [ ] Budget: `npm run build:clients && npm run budget`; lower Learn caps only where the drop is large (note the new numbers in the commit), remove
      `hindi-*.js`.
Tests: all Learn + console + core suites green. Visual: console 31 `console-*.png` (header button gone; `e2e/visual/screens.visual.ts`,
`onboarding.visual.ts`); Learn shots unchanged (verify by CI diff = 0 Learn shots).
Done: no Devanagari in `web/src/learn/**/*.ts(x)` except tests asserting it is absent; no `hg`/`hi` chrome code paths; console has no language switch;
announcements editable in English only; checks green.
Risks: codemod hitting a non-Tri 3-tuple (mitigated by the skip list + typecheck); budget pattern removal must match file removal (bundle-budget.mjs:31
fails on unmatched patterns).

### S0b: contract (branch `claude/tp1-api`, worktree `/home/user/wt/tp1-api`)

Goal: freeze every schema/type/route shape TP1 needs, so lanes build in parallel against real types and fakes. Stubs return the built-in default
catalog or empty-but-valid shapes, **never fake learner-facing numbers** (counts = null).

Owned files (new unless noted): `store/migrations/0099_learn_catalog.sql`, `0100_problem_extras.sql`, `store/src/migrate-0099.test.ts`,
`migrate-0100.test.ts`; `core/src/learn-catalog.ts`(+test), `core/src/learn-catalog-default.ts` (generated), `core/src/problem-extras.ts`(+test),
`core/src/learn-search.ts`(+test), `core/src/index.ts` (hub), `core/src/learn-config.ts` (hub: new keys); store skeletons
`store/src/learn-catalog-store.ts`, `learn-reaction-store.ts`, `peer-solution-store.ts`, `learn-search-store.ts`, `learn-counts-store.ts`,
`store/src/index.ts` (hub); api `learn-catalog.ts`, `learn-catalog-routes.ts`, `learn-engage-routes.ts` (predict/reaction/solutions + staff solutions),
`learn-search.ts`, `learn-search-routes.ts`, `learn-home.ts` + `learn-home-routes.ts` (counts, topics), `content-manager.ts` + `content-manager-routes.ts`,
`media-admin-routes.ts` (503 `not_configured` until P28), edits to hubs `server.ts`, `assemble.ts`, `openapi.ts`, `schemas.ts`; small real edits in
`practice.ts` + `practice-routes.ts` (problem view/list/progress new fields, see below), `prep-community.ts` (return `{companies, asked}` shape),
`prep-routes.ts` (TrackItem `quiz`), `api/src/content/schemas.ts` + `types.ts` (regenerated), `docs/content/schema/dsa-problem.schema.json`,
`sql-problem.schema.json`, `lesson.schema.json`, `docs/content/CONTENT-FORMAT.md` (v1.2 note), `scripts/content-schemas.mjs` (if needed),
`scripts/learn-launch-course.mjs` (also emit the core default); web `practice/client.ts`, `learn/data.tsx`, `learn/fake-api.tsx`, new
`learn/fixtures-tp1.ts`; console `api.ts` (methods + types); `docs/openapi.json`.

**0099_learn_catalog.sql** (`SET LOCAL lock_timeout='5s'`): exactly map-catalog.md §3.2: `learn_catalog_nodes` (kind hub|roadmap|step|course|sheet|section|subsection,
parent FK cascade, slug `^[a-z0-9][a-z0-9-]{0,40}$` required for hub/roadmap/course/sheet, unique `(org_id,kind,slug)`, `position`, `text_language`
en|hi-Latn, title ≤160, subtitle ≤400, body ≤20k (About), `translations` jsonb (0079 CHECKs: keys ⊆ {en,hi-Latn}, not own language, ≤60k; FAQ lives in
`meta.faq`/`translations[*].faq`), `meta` ≤16 KB, `source` jsonb, `published`, `version` (optimistic lock as 0097), `updated_by`, timestamps),
`learn_catalog_cards` (step → target node XOR widget jsonb), `learn_catalog_items` (manual section/subsection items: problem_id XOR lesson_id FKs,
no cascade on content FKs, `tier` 1-3 override, `extras` ≤4 KB {video, links} allow-listed). RLS: restrictive tenant isolation on all three, staff all,
learner SELECT nodes `published`, cards/items readable (store filters by readable parents, as `prep_modules`). GRANTs to `parikshaa_app`.
No SQL seeding (default served from core when an org has zero rows; seed endpoint copies it).

**0100_problem_extras.sql** (justification for Faisle: the format already carries extras, but `content_items.item` holds the latest, possibly
unpublished, version (`0075_content_uploads.sql:67-97`, `content-store.ts:1040-1048`), so Learn needs a publish-time projection on the live row):
```sql
ALTER TABLE practice_problems
  ADD COLUMN level  text CHECK (level IS NULL OR level IN ('L0','L1','L2','L3','L4')),
  ADD COLUMN extras jsonb NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(extras)='object' AND octet_length(extras::text) <= 200000);
CREATE TABLE learn_reactions (org_id, learner_id, kind ('problem'|'lesson'), ref_id, value smallint (-1|1), created_at,
  PRIMARY KEY (org_id, learner_id, kind, ref_id));                -- RLS: tenant + learner-own write (0046 DO-loop pattern), staff read
CREATE INDEX learn_reactions_ref ON learn_reactions (org_id, kind, ref_id);
ALTER TABLE prep_code_shares ADD COLUMN listed boolean NOT NULL DEFAULT false, ADD COLUMN submission_id text,
  ADD COLUMN hidden_at timestamptz, ADD COLUMN hidden_by text;
CREATE INDEX prep_code_shares_listed_idx ON prep_code_shares (org_id, problem_id, created_at DESC) WHERE listed AND hidden_at IS NULL;
ALTER TABLE prep_companies ADD COLUMN region text NOT NULL DEFAULT 'global' CHECK (region IN ('global','india'));
CREATE INDEX practice_problems_search_idx ON practice_problems USING gin (to_tsvector('simple', title || ' ' || coalesce(translations->'hi-Latn'->>'title','')));
CREATE INDEX prep_lessons_search_idx ON prep_lessons USING gin (to_tsvector('simple', title || ' ' || coalesce(translations->'hi-Latn'->>'title','')));
```
(Check column names of `prep_lessons.translations` and `practice_problems.translations` against 0079 before writing; no pg_trgm.)

**Core types (shared API/console/web, zod + normalize like learn-config.ts):**
- `learn-catalog.ts`: node kinds, `meta`/`source` per kind (map-catalog §3.3: course `meta {group, codeLang cpp|java|python|null, tone (DESIGN-SYSTEM
  tokens only), motif, label, badge, stats.minutes override, default, pinnable, focusDefault list|focus, faq}`, `source {type:"track", track, from, to}`;
  sheet `meta.levels` tiers from difficulty with our own labels; step `meta {optional, badge}`; widget union topics|companies|link), learner response
  types `CatalogIndex`, `HubView`, `CourseCard` (`stats {sections, modules, lessons, problems, quizzes, minutes}`, `progress`, `live`), `CourseDetail`,
  `SheetView` (`levels[{tier,label,done,total}]`, `sections[{subsections[{items}]}]`, `online: number|null`, `about`, `faq`, `next`), staff
  `StaffNode` etc., permission rule table (map-catalog §3.4).
- `learn-catalog-default.ts`: generated by extending `scripts/learn-launch-course.mjs` from today's `COURSES` (courses.ts:57-178) + `LAUNCH_STAGES`
  (launch-course.ts:13-27): hub `learn` → roadmap `dsa-cp` → 4 steps → the 8 courses with **slugs = today's ids** (`track-cpp`… `cp-java`), `default` on
  `track-cpp`, 13 stage sections, Hinglish titles from curriculum, no Devanagari; plus sheet `dsa-cp` (`source {type:"track", track:"dsa-cp"}`).
  Also emit `LANGUAGE_CHAPTERS` (courses.ts:198-203) as `langOnly` into the default (server-side, from CURRICULA).
- `problem-extras.ts`: `ProblemExtras {hints[], approaches[], related[], topics[], patterns[], companies[{name,source}], predict {input, options[4],
  answer 0-3, why} | null, doubts[{q,a}], followUps[{q,a?}], facts[], video {url} | null}` + `normalizeProblemExtras`, learner projection
  (`publicExtras(extras, {editorialOpen, contestRunning})`: strips `predict.answer/why`, `followUps[].a`, `approaches`, `video` unless open).
- `learn-search.ts`: `SearchType = course|lesson|problem|topic|company`, result group types, `normalizeQuery` (1-80 chars, `%`/`_` escaped).
- `learn-config.ts` new keys with defaults (no migration; `normalizeLearnConfig` fills them): `reading {hinglish: true}`, `levelNames {easy,medium,hard}`
  (≤24 chars, default Easy/Medium/Hard), `patterns [{name, words[]}]` (default = `api/src/patterns.ts:9-27` moved into core), `promos [{id, enabled,
  screen, title, body, cta {label,to}, count: plans|learners|problemsSolved|null}]` (≤6), `popularTopics [{tag,label}]` (≤12), `video {hosts:
  ["www.youtube-nocookie.com","player.vimeo.com"]}`, `peerSolutions: "off"|"on"` (default off), `supportEmail: string|null`. Tests for each limit.

**API routes (typed, registered in server.ts/assemble.ts/openapi.ts; zod schemas in each routes file; security/tag like neighbours):**
| Route | Perm | S0b behaviour | Real impl |
|---|---|---|---|
| `GET /practice/:site/catalog` | OPEN | default catalog, `live` from existing tracks, `?textLang` overlay | L1 |
| `GET /practice/:site/catalog/hubs/:hub?roadmap=` | OPEN | default hub; `counts` null | L1 |
| `GET /practice/:site/catalog/courses/:slug` | OPEN | default course detail (sections + plannedChapters) | L1 |
| `GET /practice/:site/catalog/sheets/:slug` | OPEN (standing if learner) | track-bound sheet built from `prep.track()`; `online` null | L1 |
| `GET/POST/PUT/DELETE /practice-admin/catalog…` (tree, nodes, publish/unpublish, children order, move, step cards, node items, seed) | content:read/edit/publish/delete per map-catalog §3.4; person-only (`KEYS_UPLOAD_INSTEAD`, staff-auth.ts:256) | 501 `not_built` | L1 |
| `GET /practice/:site/problems/:problem` (extended) | as today | new fields default: `level null, companies (existing map), hintCount 1|0, hints [hint], predict null, doubts [], facts [], followUps [], similar [], approaches [], video null, reactions {up:null, mine:0}, isPotd` | L4a |
| `GET /practice/:site/problems` items + `asked` | as today | real (S0b: `problemCompanies` returns `asked`, prep-community.ts:187-209) | done in S0b |
| `GET /practice/:site/progress` + `bySubject {dsa,sql,mcq}` | LEARNER | real (split on `kind` + `languages` sql, practice.ts:938-967) | done in S0b |
| Track item `quiz?: number` (lesson quiz count) | as today | real (count `prep_lesson_quiz` per lesson in `#items`, prep.ts:278) | done in S0b |
| `POST /practice/:site/problems/:problem/predict {choice}` | OPEN, rate-limited (as visualDocs practice-routes.ts:271) | 404 `no_predict` | L4a |
| `PUT /practice/:site/problems/:problem/reaction`, `PUT /practice/:site/lessons/:lesson/reaction {value -1|0|1}` | LEARNER | 501 | L4a |
| `GET/POST /practice/:site/problems/:problem/solutions`, `DELETE …/solutions/:id` | GET OPEN but 403 `editorial_locked`/`off`; POST LEARNER | 403 `off` | L4a |
| `GET /practice-admin/solutions?problem=`, `PUT /practice-admin/solutions/:id {hidden}` | content:review (2FA) | 501 | L4a |
| `GET /practice/:site/search?q&types&limit` | OPEN, 60/min/IP, `private, max-age=30` | `{q, groups: []}` | L5b |
| `GET /practice/:site/counts` | OPEN, cached 5 min | all null | L5a |
| `GET /practice/:site/topics` | OPEN | `[]` | L5a |
| `POST /practice-admin/potd/fill {from, days, problemIds[]}` | content:publish | 501 | L5b |
| `GET /practice-admin/content/items`, `/items/summary`, `/items/:ns/:slug` | content:read, detail person-only | 501 | L6 |
| `POST /practice-admin/content/check`, `POST /practice-admin/content/items`, `PUT /practice-admin/content/items/:ns/:slug/draft {item, expect{version,hash}}` | content:edit | 501 | L6 |
| `/practice-admin/content/media*` | content:edit | 503 `not_configured` | L7 (only if O28 live) |
| `CompanyCard.region`; staff company body `region` | as today | `"global"` | L5b |
- [ ] Clients: `web/src/practice/client.ts` (all types/methods above + `TrackItem.quiz`, `Problem` new fields, `ProgressView.bySubject`,
      `ProblemListItem.asked`, `CompanyCard.region`), `learn/data.tsx` hooks (`useCatalog`, `useHub`, `useCourseDetail`, `useSheet`, `useSearch`
      (debounced 200 ms, keepPreviousData), `useCounts`, `useTopics`, `useProgress`, `useSolutions`, mutations `useReaction`, `usePredict`),
      console `api.ts` (catalog CRUD, content manager, solutions, potd fill, media). Empty marker blocks per lane.
- [ ] Fakes: `learn/fixtures-tp1.ts` (default catalog index/hub/course/sheet with 2-level sections, a problem with full extras EN + Hinglish, search
      groups, counts above/below floor, progress bySubject, solutions list) and default routes in `fake-api.tsx` returning them.
- [ ] Format v1.2 (optional fields only, existing hashes unchanged): dsa + sql base and `$defs/text`: `video_url`, `check` (`$defs/mcq_inline`,
      the "now your turn" predict), `doubts[{q,a}]`, `follow_ups[{q,a?}]`, `facts[]`; lesson `$defs/text` `video_url`. Regenerate
      `api/src/content/schemas.ts`/`types.ts` (`node scripts/content-schemas.mjs`), CONTENT-FORMAT.md v1.2 section. Gates/projection = L4a.
- [ ] `npm run openapi`; budgets unchanged (no UI).
Tests: migrate-0099/0100 (constraints, RLS learner vs staff, cascade, slug unique, translations CHECKs), core zod/normalize tests (catalog meta per
kind, default catalog == old constants: 8 courses, ids, stage ranges, codeLang, no Devanagari), learn-config new-key defaults/limits, route registration
smoke (each new route answers with its stub status; openapi lists them), `asked`/`bySubject`/`quiz` real-behaviour tests in practice/prep tests.
Done: every TP1 route in openapi with final request/response schema; both migrations apply on a fresh DB and on a DB at 0098; fakes cover every new route.
Risks: contract churn later (mitigate: lanes may extend response fields additively in their own route files; changing a field = coordinator);
generated default drifting from courses.ts until L2a deletes the constants (test pins them equal).

### S0c: glue (on `claude/tp1-seam`, one agent, after S0a and S0b are reviewed)

- [ ] `claude/tp1-seam` from updated `claude/learn-v2`; merge `claude/tp1-en`, then `claude/tp1-api` (expected conflict: `Practice.tsx`, trivial).
- [ ] Web hub wiring (so lanes never touch LearnApp.tsx/screens.ts/launch.ts):
  - Split `LearnCourse.tsx`: `LaunchToday`/`Today`/`ChaptersCard` (:663-811) → new `LearnToday.tsx`; shared bits (`useCourse` :155, `Before`, `Standing`
    :215, `SignedOutLine`, `NextCard` :249, `ItemRow`) → new `course-parts.tsx`; `LearnApp.tsx:44` lazy `LaunchToday` from `LearnToday.tsx`. No behaviour change.
  - Extract `findScreens`/`SearchDialog` (`LearnApp.tsx:1029-…`) → `learn/search.tsx`; add empty `learn/top-streak.tsx` slot rendered in TopBar (`:591`).
  - Hub route: `screens.ts:158` `SUB_ROUTE` add `roadmap`; `LAZY.roadmap` → new stub `LearnHub.tsx` (exports `Hub`), replacing the placeholder
    (`LearnApp.tsx:846-877`); `launch.ts` `LAUNCH_SUB` gets `roadmap` if the screen is on.
  - New `learn/catalog.ts` facade: `useCourseDef(id)`, `courseIdValid(id)`, `codeLangOf(id)` (catalog `codeLang`, fallback today's id-suffix regex
    `launch.ts:84`), `trackOf(course)`. Rewire consumers to it: `LearnApp.tsx:12,318` (COURSE_IDS back link), `LearnLesson.tsx:8,11,317`,
    `LearnEditorial.tsx:12,661,671`, `code-language.ts`/`LearnWorkspace.tsx` (langOfCourse). Backing = default catalog until L2a switches to API.
  - New `learn/sequence.ts`: `useSequence(at)` → `{prev, next, index, total}` over a course/sheet order (track order now); L2b refines, L3/L4b consume.
  - Shared `Donut` (3+ segments, SVG, text legend, not colour-only) in `brand/src/kit.tsx` + `kit.css` (+ kit test with axe); console/exam unaffected unless imported.
  - Empty marker blocks in client.ts, data.tsx, fake-api.tsx, text.ts for L2a, L2b, L3, L4b, L5a, L5b.
- [ ] Console hub wiring: `learn-nav.ts` content tabs add `items` ("Content"), `catalog` ("Catalog"), `pictures` (hidden unless media configured),
      `solutions` ("Peer solutions", hidden while `peerSolutions` off); `PracticeTab` union; `Practice.tsx` lazy stubs + `<Suspense>` for `Catalog`,
      `Content`, `ContentItem`, `ContentEditor`, `ContentForm` (loaded by ContentEditor), `MediaLibrary`, `PeerSolutions`; each stub file renders
      `EmptyState` "Opens soon". `LearnSettings.tsx`: scalar controls for `reading.hinglish`, `levelNames`, `video.hosts`, `peerSolutions`, `supportEmail`
      (lists promos/topics/patterns are L5a). `actions.ts` audit words for every new audit action.
- [ ] `bundle-budget.json`: new lines with initial caps (web `LearnHub-*.js` 8 / `.css` 2, `LearnToday-*.js` 8 / `.css` reuse learn-course; console
      `Catalog-*.js` 7, `Content-*.js` 6, `ContentItem-*.js` 6, `ContentEditor-*.js` 10, `ContentForm-*.js` 8, `MediaLibrary-*.js` 5, `PeerSolutions-*.js` 4,
      `content-shared-*.js` 3 if split, `.css` 1 each). Console `index-*.js` must stay ≤188 (S0a frees ~0.3-0.5 KB).
- [ ] Full checks + openapi; push `claude/tp1-seam`; create `claude/tp1-int` = seam.
Visual: `learn-roadmap-*` change (placeholder → hub stub "Opens soon" until L2a; acceptable, regenerated at PR). Done: lanes can start; all checks green.

---

## 4. L1: catalog backend + console builder (`claude/tp1-l1`)

Items: #28-#31/#37 admin side, TP1 "Catalog (0099) … courses.ts/launch-course.ts hat jayenge" (backend half), console drag-reorder builder.
Owned: `store/src/learn-catalog-store.ts`(+test), `api/src/learn-catalog.ts`(+test), `api/src/learn-catalog-routes.ts`(+test),
`console/src/components/Catalog.tsx`, `catalog.css`, `Catalog.test.tsx`, `e2e/tests/catalog-admin.spec.ts` (new), marker blocks L1.
Checklist:
- [ ] Store: `tree(org)`, `node`, `create`, `update(expect version)` (409 `stale`), `publish/unpublish`, `reorder(parent, ids, version)`, `move`,
      `setCards(step)`, `setItems(node, ≤500)`, `delete`, `seed(default)` (idempotent, skips existing slugs), learner reads `published` subtree,
      `missingLanguages` (Hinglish only) per node. Never reference `prep_modules.id`/`prep_items.id` (rewritten by `saveTrack`, prep-store.ts:528).
- [ ] Service: zero rows → core default (current S0b behaviour); rows → rows. Course stats server-side: modules (placed), lessons, problems, quizzes
      (Σ `prep_lesson_quiz` of the course's lessons, 0046:10-18), minutes (Σ lesson `est_minutes` + problem estimate 20/40/60 prep.ts:296, override
      `meta.stats.minutes`), `live` (= today's `liveCourses` total>0). Sheet: track-bound (sections = modules, items + standing from `prep.track()`) or
      manual (`learn_catalog_items` + same `#state`); `levels` from difficulty (or `tier` override); `online` = distinct learners with a submission /
      lesson-done / focus session on the sheet's items in the last 15 min, through `socialProof(n, config)` (null below floor). Hub `counts.learners`
      likewise. Reject course slug whose id suffix contradicts `codeLang` (keeps `launch.ts:84` true). `?textLang` overlay like `localizeTrack`
      (content-view.ts:134).
- [ ] Routes real (permission matrix map-catalog §3.4: editor = unpublished only; reviewer/owner = publish, live edits, reorder under published,
      2FA via NEEDS_TWO_FACTOR; delete = content:delete; API keys refused). Audit `learn.catalog_node_{created,changed,published,unpublished,deleted,reordered}`.
- [ ] Console `Catalog.tsx` (lazy): tree (hub → roadmap → step → cards; course/sheet → section → subsection → items), native HTML5 DnD + grip + keyboard
      (Alt+↑/↓, up/down buttons; pattern `ExamEditor.tsx:297-324`), one `children` call per drop, optimistic with rollback on 409; node form with
      **English / Hinglish** `Seg` (base marked, Hinglish missing → dashed pill), About (Markdown) + FAQ list per language, meta fields (group, codeLang,
      tone/motif pickers limited to DESIGN-SYSTEM tokens, badge, pinnable, focus default, step optional), source picker (track + stage range) or manual
      items via a Drawer picker (problem/lesson search over existing admin lists; switch to L6's content list when merged), card picker for steps,
      `Gate`/`TwoStepBanner` (content-kit.tsx:34,81) on every write, "Use the launch courses" seed button, publish/unpublish per node, 5 states, phone layout.
- [ ] Never write `prep_tracks` order; doc comment notes the publish re-order hazard (content-uploads.ts:1616-1750) is irrelevant because catalog
      references curriculum stage/module slugs and catalog items.
Tests: store (CRUD, version 409, reorder, move cycle refused, cascade, seed idempotent, learner sees published only, RLS), service (default vs rows,
stats numbers on a fixture track, online floor null/number, textLang overlay), routes (permission matrix: editor vs reviewer vs owner vs API key,
2FA, audit), console component tests with axe (drag via keyboard, 409 rollback, Hinglish missing pill), e2e `catalog-admin.spec.ts` (seed → rename
course in Hinglish → reorder → publish → learner `/catalog` reflects).
Budgets: `Catalog-*.js` ≤7 (raise with reason). Visual: none in Learn; add console shots `console-catalog-1440-{dark,light}` (+390) in `screens.visual.ts`.
Done: an admin can seed, edit (EN + Hinglish), reorder, publish catalog nodes and the learner API reflects it; default fallback unchanged for orgs
with no rows; all checks green. Risks: permission edge cases (live vs draft) → keep the table in core and test it once; DnD accessibility → keyboard
path is the primary test.

## 5. L2a: hub, roadmap, courses (`claude/tp1-l2a`)

Items: #28 hub tabs, #29 roadmap timeline + cards, #30 headline + real counts, #31 course card meta; deletes hard-coded catalog in web.
Owned: `web/src/learn/LearnHub.tsx`, `learn-hub.css`, `LearnHub.test.tsx`, `LearnCourse.tsx`, `course-parts.tsx`, `learn-course.css`,
`LearnCourse.test.tsx`, `courses.ts`, `courses.test.ts`, `launch-course.ts` (delete), `launch-course.test.ts` (delete/move), `catalog.ts`(web facade),
`launch.test.ts` (COURSE_IDS part), `launch.ts` (exception to the hub rule: only the `COURSE_IDS`/`courseFromAddress`/`langOfCourse`
lines :54-84, nothing else), marker block L2a, `e2e/tests/learn-hub.spec.ts` (new).
Checklist:
- [ ] `catalog.ts` backs `useCourseDef` etc. with `useCatalog()` API data (skeleton while loading; `?course=` validated by regex until loaded, then by
      slug list); delete `COURSES`, `DEFAULT_COURSE`, `LAUNCH_STAGES`, `COURSE_IDS`, `LANGUAGE_CHAPTERS`; `courses.ts` keeps pure layout fns
      (`courseOf`, `courseModules`, `itemsIn`, `chaptersOf`, `itemPath`) taking `sections` from `GET catalog/courses/:slug` instead of constants.
      URLs unchanged (`course/<slug>`, `?course=`, `lessons/<slug>?track=&course=`, `sheet/<slug>`, localStorage `parikshaa.learn.<site>.course`).
- [ ] `Hub` (screen `roadmap`, sub-route `roadmap/<hub>`): tabs = hub roadmaps (tablist with arrow keys; phone scrollable row), headline/sub from node
      (content, `data-content`), counts (learners, problems, lessons) from hub `counts` (null → hidden), vertical timeline `<ol>` with step dots
      done/now/next/optional (mock RoadmapBody `rd-*`), cards grid (course card, sheet card with badge, list/topics/companies widgets, "Soon" dashed
      cards for unpublished/`live:false`), step drawer optional ("Why it matters", ring %, inside list) if time allows, signed-out view, 5 states.
- [ ] Courses page + `CourseCard` (`LearnCourse.tsx:432-548`): chips from catalog `group`/`codeLang`; meta line "N modules · N lessons · N problems ·
      N quizzes · N h" from `CourseCard.stats` (`CS.meta` :130 replaced); headline counts (#30) on Courses header (:457-460).
- [ ] Course page (:559-662): sections from catalog; About/FAQ block reused from L2b? → no: L2a renders course About/FAQ with its own small
      `<details>` list (L2b does the sheet one; extract to a shared component only at integration if identical).
Tests: `courses.test.ts` rewritten (layout fns with catalog sections fixture; default catalog equivalence lives in core test), `LearnCourse.test.tsx`
(meta line, chips, 5 states), `LearnHub.test.tsx` (tabs keyboard, timeline states, floor hides counts, signed out, phone), e2e `learn-hub.spec.ts` +
update `learn-launch.spec.ts` (4 specs: course URLs still work).
Budgets: `LearnHub-*.js/.css`, `LearnCourse-*.js` (≤11; should drop with constants gone). Visual: `learn-roadmap-{1440,390}-{dark,light}`,
`learn-roadmap-1100-dark` (placeholder → hub), `learn-launch-courses-{1440,390}-*`, `learn-launch-course-*` (+`-cpp-1440-dark`).
Done: no hard-coded course list in web; hub/roadmap/courses render from the API (default or admin rows); counts real or hidden; checks green.
Risks: launch-mode routing (`launch.ts` `LAUNCH_SUB`, `homeOf`) → hub reachable only when `roadmap` screen is on; first paint flash while catalog loads
→ cache via react-query + localStorage like `useLearnConfig`.

## 6. L2b: sheet page (`claude/tp1-l2b`)

Items: #32 list/focus-mode modal, #33 header (+ real "N learning now"), #34 progress card + share, #35 focus-mode / plan buttons, #36 toolbar,
#37 2-level accordion + resource columns, #38 About/FAQ.
Owned: `web/src/learn/LearnSheet.tsx`, `learn-sheet.css`, `LearnSheet.test.tsx`, `sequence.ts`, new `learn-mode.ts`, new `focus-mode.tsx`
(modal), marker block L2b, `e2e/tests/learn-study.spec.ts` (sheet parts).
Checklist:
- [ ] Data from `useSheet(slug)` (sections → subsections → items; track-bound sheet = sections only, no subsections) replacing `useTrack` for sheets.
- [ ] Header: eyebrow, title (content), sub "N items in M sections", "Know more" link (#38), "N learning now" only when `online` non-null; crumbs hub → sheet.
- [ ] Progress card: big done/total + level strip/Donut (S0c `Donut`) with `config.levelNames` labels; Share = Web Share API / copy link with
      "I have done N of M in <sheet>" (signed-in only); no image backend.
- [ ] Buttons: "Start focus mode" (#35 → focus mode), "Plan with My plan" hidden when `plan` screen off (`screenSetting(config,"plan")`).
- [ ] Toolbar: search (exists), All/To do/Done Seg (exists), level filter chips, "Random unsolved" (reuse `LearnProblems.tsx:~262` logic via a small
      shared fn in `sequence.ts`), ⋯ menu (expand/collapse all, reset filters); filters in URL query.
- [ ] 2-level accordion: section row (thin meter + x/y + chevron, `aria-expanded`) → subsection → `<table>` (scope headers, scroll region tabIndex 0):
      status, title, level chip, minutes, lesson link, practice link, editorial (`problems/<slug>/editorial`, locked state), video (item `extras.video` or
      lesson video), note flag (`useNotes`), bookmark (`useLists`; lessons device-only). Phone ≤860: labelled cards. Done checkbox only for lessons
      (problems are done by the judge; say so in a tooltip-free line).
- [ ] Focus mode (#32): first open of a sheet/course shows "Choose how you learn": List / Focus mode with mini wireframes + "Remember my choice"
      (device, `learn-mode.ts` via `flag.ts deviceStore`); default from catalog `meta.focusDefault`; ⋯ menu "Change learning view". Focus = open the next
      item with `?seq=<sheet>` so lesson/workspace prev/next follow the sheet (`sequence.ts` real impl over sheet order).
- [ ] About/FAQ (#38): bottom section, tabs About / FAQ (content, TextLangSwitch), `<details>` FAQ; no "feature comparison".
Tests: LearnSheet.test.tsx (2 levels, filters + URL, random, focus modal remember, share signed-out hidden, online floor, phone cards, 5 states, axe),
sequence.test.ts; e2e `learn-study.spec.ts` (open sheet → focus mode → next item).
Budgets: `LearnSheet-*.js` 5 → expect ~9, `.css` 2 → ~3 (raise with reason in commit). Visual: `learn-dsa-sheet-{1440,390}-*`, `learn-sheet-390-*`.
Done: a published manual or track-bound sheet renders with 2 levels, level progress, focus mode, About/FAQ, all admin-driven; checks green.
Risks: chunk growth (split focus modal lazily if >9 KB); `sequence.ts` consumers (L3/L4b) rely on its signature: do not change it.

## 7. L6: console content manager (`claude/tp1-l6`)

Items: NEXT-UI P17 (list + item page), P26 languages half (EN/HG pills, "Hinglish missing", filter), P29a-lite (JSON editor both languages).
Owned: `api/src/content-manager.ts`(+test), `content-manager-routes.ts`(+test), `store/src/content-store.ts` (new methods only: `catalog`,
`summary`, `detail`), `api/src/content-uploads.ts` (new `editItem`/`check` + making `#intake` callable with `origin.source 'console'`),
`console/src/components/Content.tsx`, `ContentItem.tsx`, `ContentEditor.tsx`, new `content-shared.tsx` (moved `GATE_WORDS` :26, `TYPE_WORDS` :53,
`NOT_ON_LEARN` :63, `standingOf` :73, report list), `BulkUpload.tsx` (import from content-shared + languages pills), `content-kit.tsx` (add
`Toolbar`, `Pager`; do NOT import ContestKit's Pager), their tests/css, `e2e/tests/content-upload.spec.ts` (extend) + new `content-edit.spec.ts`.
Checklist:
- [ ] Store `catalog({type, state, lang, q, after, limit≤100})` keyset `(updated_at, namespace, slug)` over real columns only (`type`, `state`,
      `languages`, `published_version`, title/slug `q`), never selecting `item`/`built`; `summary()` counts type × state; `detail(ns, slug)`.
- [ ] Routes: list, summary, detail (person-only, audit sampled 1/20).
- [ ] Editor save = one-item console upload: `editItem(actor, {item, expect})` wraps the item in a synthesized `bundle@1` (bundle_id
      `editor-<ns>-<slug>`, author = actor, licence/originality from the kept manifest) → `#intake`; 409 `changed` when `expect` ≠ current
      (check in the same transaction as `createUpload`, since P10's base_version columns don't exist); 422 `slug_fixed`/`type_fixed`; `POST /check`
      runs gates 1-2 + duplicate + standing, stores nothing. Counts against `INTAKE_LIMITS.uploadsPerHour` 60 (content-uploads.ts:233): show the limit.
      Publish = existing `POST /practice-admin/content/publish {upload: current.uploadId, items:[key]}` (content-routes.ts:158).
- [ ] Console `Content.tsx`: FigureStrip counts, Toolbar (search, type, state, "Missing Hinglish" filter), Pager, table → phone cards, 5 states.
      `ContentItem.tsx`: Overview (state, versions published/current, languages pills EN/HG, places), rendered preview via brand Markdown with
      English/Hinglish Seg, last gate report (shared), Edit + Publish via `Gate`. `ContentEditor.tsx`: Seg **English / Hinglish** (base vs
      `translations["hi-Latn"]`, base marked), JSON textarea with pointer-located problems, dirty guard (ExamEditor.tsx:86-90), Save draft → poll report →
      Publish; tab "Form" lazy-loads `ContentForm` (L7) for supported types.
- [ ] P26: languages pills + dashed "Hinglish missing" + "Missing a language" filter in the shared GateReport (BulkUpload + ContentItem).
Tests: routes (keyset, filters, 404, permission, person-only), editItem (409 changed, slug_fixed, same-hash skip, Hinglish-only edit, rate limit),
components with axe, e2e edit → save → publish.
Budgets: `Content-*.js` 6, `ContentItem-*.js` 6, `ContentEditor-*.js` 10, `BulkUpload-*.js` 5 (0.8 KB headroom: move code out, not in), `Practice-*.js` 18.
Visual: new console shots content list/item/editor 1440 (+390 list). Done: an editor finds any item, edits EN or Hinglish JSON, saves a draft that
runs the gates, and a reviewer publishes it from the item page; checks green.
Deferred (need P10 + a migration number, not reserved): P27 lifecycle, P30 versions/rollback/review rule, P31 bulk/export, P32 tests tab, P33 approvals,
409 `managed_by_content` on legacy editors. Record in tracker 142g.
Risks: `#intake` refactor regressions (existing content-uploads tests must stay green unchanged); list query cost (EXPLAIN on staging-sized fixture).

## 8. L4a: problem extras backend (`claude/tp1-l4a`)

Items: data side of #43, #44, #45, #47, #48 (like), #40 (lesson like store), #49 none.
Owned: `api/src/content-publish.ts` (dsa/sql `problemOf` ~:555-584 projects `level` + `extras` + Hinglish overlay `extras`), `api/src/content-rules.ts`
(v1.2 gates: check/predict 4 options, answer in range, `why` non-empty, length caps, video URL https + allow-listed host warning), `store/src/practice-store.ts`
(`ProblemTextOverlay` strictObject :105-130 gains `extras`; read/write `level`/`extras`), `api/src/practice.ts` + `practice-routes.ts` (problem view
section only :599-637 / :71; S0b's list/progress parts stay), `api/src/content-view.ts` (`localizeProblem` :110-120 overlay extras),
`api/src/learn-engage-routes.ts`(+test), `store/src/learn-reaction-store.ts`, `peer-solution-store.ts`(+tests), `api/src/sahayak.ts` only if hints 2..n
become free (default yes: serve authored hints; tutor ladder untouched), a reproject path for already-published items (extend the existing reproject/repair
in content-store `setLiveText`-style, or a `--extras` flag in the existing reproject CLI), `e2e/tests/learn-extras-seed.ts` (new seed helper).
Checklist:
- [ ] Publish projection in the same transaction as the row; Hinglish fields in `translations['hi-Latn'].extras`; unpublished drafts never visible.
- [ ] Problem view: `level`, `companies` (staff reports via `problemCompanies`, Plus-filtered; content claims console-only), `hintCount` + `hints`
      (all authored hints, free), `predict` (no answer; never while a contest runs, `#running` practice.ts:672), `doubts`, `facts`, `followUps`
      (answers only when `#editorialOpen` practice.ts:679-683), `similar` (published only; fallback top-5 by shared patterns `patterns.ts:37`),
      `approaches` + `video` (editorial open), `reactions {up: socialProof(n), mine}` (dislikes never shown), `isPotd`.
- [ ] `POST predict` → `{correct, answer, why}`; reactions upsert/delete (problem + lesson; lesson GET gains `reactions`); peer solutions: POST lists an own
      **passed** submission (copy into `prep_code_shares` listed, reuse `SHARES_PER_DAY` + contest guard prep.ts:1447-1458), GET (editorial-open viewers
      only, never during a contest, display name only, keyset by createdAt), DELETE own; staff list/hide (copy comments moderation practice-routes.ts:778-828,
      audit `prep.solution_hidden`); whole feature 403 `off` while `config.peerSolutions` = off.
- [ ] Reproject existing published dsa/sql items once (dry-run count first, like the 1,672 time-limit reproject) so live problems get `level`/`extras`.
Tests: publish projection (draft not leaked, Hinglish overlay), gates v1.2, view gating (contest, editorial locked/open, signed out), predict, reactions
(floor, own row only, RLS), solutions (not passed → 422, off → 403, hidden excluded, privacy fields), reproject dry-run.
Budgets: none (API). openapi yes. Done: extras authored in a bundle reach the learner API correctly gated; checks green.
Risks: `practice_problems` read paths that `select *` (e.g. `problemsByIds` full rows, map-problem §2.3 perf note) now carry `extras` → keep briefs
excluding it; hints-free changes Sahayak expectations (`sahayak.ts:40,46,378-382`) → leave tutor code, only the view serves authored hints.

## 9. L3: lesson player (`claude/tp1-l3`)

Items: #39 3 panes + video, #40 footer like / bug / prev-next, #41 TOC + % read; reading-language admin flag.
Owned: `web/src/learn/LearnLesson.tsx`, `learn-lesson.css`, `LearnLesson.test.tsx`, `LearnEditorial.tsx` (TOC extraction only), new `toc.tsx`,
new `video-embed.tsx`, new `reactions.tsx` (like/dislike button, reused by L4b), `TextLang.tsx` + `text-lang.ts` (hide switch + force "en" when
`config.reading.hinglish` false; also hides onboarding READING question via a `readingOn(config)` helper that `LearnPlan.tsx:372,689` calls → one-line
edit in LearnPlan allowed), `api/src/page-headers.ts` (CSP `frame-src` for `/practice/` adds `config.video.hosts`... see risk), marker block L3,
`e2e/tests/learn-study.spec.ts` (lesson parts).
Checklist:
- [ ] Left pane: whole course/sheet tree from `useCourseDetail`/`useSheet` (via `sequence.ts`) with search, section fold, per-item minutes, done ticks,
      current highlighted; phone → Drawer "Contents".
- [ ] Centre: optional embedded video (`video-embed.tsx`: iframe only for hosts in `config.video.hosts`, `youtube-nocookie`/`player.vimeo` URL
      normalization, `title`, `loading="lazy"`, `referrerpolicy`, `allow` minimal; else today's external link `safeVideo` :122); article; quiz; footer.
- [ ] Right pane: "On this page" TOC from `##` headings (move `useReading`/`Toc`/`scan` from `LearnEditorial.tsx:115,545,584` into `toc.tsx`; assign ids to
      rendered `h2` at runtime, no brand change) + "N% read" text (aria-live off, 5 % steps); narrow/phone top bar as editorial. Discussion slot = TP2.
- [ ] Footer: like/dislike (`reactions.tsx` → `PUT lessons/:l/reaction`, count via floor), Notes jump, prev/next via `sequence.ts` (sheet/course order),
      "Report a mistake" hidden unless `config.supportEmail` (then `mailto:` with lesson slug) — table is TP5/0105.
Tests: LearnLesson.test (3 panes, tree search, TOC + %, video allow-list vs external link, like, prev/next in sheet order, reading flag off hides switch,
5 states, phone, axe), toc.test, LearnEditorial.test still green; CSP test in `static.test.ts`.
Budgets: `LearnLesson-*.js` 9 → ~12 (raise with reason), `LearnEditorial-*.js` may shrink. Visual: `learn-lesson-{1440,390}-*`, editorial shots
(`learn-editorial-1440-light-hg` etc.) if TOC markup changes.
Done: lesson has tree / content+video / TOC panes, all admin-driven (video hosts, reading flag); checks green.
Risks: CSP is built per path in `page-headers.ts:37-56` without config access → default: hard-allow the two default hosts in `frame-src` for
`/practice/` and let the config only narrow (owner-added hosts beyond those need a code change; note it in Faisle). Web may also be served by Pages
(check `deploy-web` headers) → coordinator verifies on staging.

## 10. L4b: problem page UI + editor (`claude/tp1-l4b`)

Items: #43 tabs + peer solutions tab, #44 chips, #45 now-your-turn MCQ, #47 doubts/follow-ups/facts/similar, #48 like/timer/prev-next, #49 editor,
#50/#53 regression.
Owned: `web/src/learn/LearnWorkspace.tsx`, `learn-workspace.css`, `LearnWorkspace.test.tsx`, new `problem-extras.tsx`, `predict.tsx`, `solutions.tsx`,
`editor-tools.tsx`, `choice.tsx` (reuse, additive), `components/CodeEditor.tsx` (additive optional `onReady(view)` prop only), marker block L4b,
`e2e/tests/learn-workspace.spec.ts`.
Checklist:
- [ ] Chip row under title: level, POTD tag (`isPotd`), "Hints (n)" (scrolls/opens hints accordion: all authored hints free), "Companies" disclosure.
- [ ] Predict block before code (`predict.tsx` reusing `choice.tsx` radio cards, `POST predict`, explanation after check; hidden in contests).
- [ ] Statement-bottom accordions: doubts, follow-ups (answers when editorial open), facts, similar (links with status); each hidden when empty.
- [ ] Tabs: Problem / Editorial / Solutions (peer; hidden while `peerSolutions` off; locked state until editorial open; "Share my accepted solution"
      from a passed submission) / Submissions / My note.
- [ ] FocusBar right: like/dislike (`reactions.tsx` from L3), stopwatch (device per problem, pause, reduced motion = no ticking seconds), prev/next via
      `sequence.ts`; "Report a mistake" as L3 (supportEmail only).
- [ ] Editor: code tabs per problem (draft key `…draft.<slug>.<tab>` + index; old key → tab 1; run/submit active tab), copy, re-indent ("Format" =
      `indentSelection`, label it "Re-indent"), fullscreen (Fullscreen API on the code pane, Esc), editor settings popover (font size, tab size; device),
      "Guide me" = Sahayak toggle with `SoonTag` (faisla 4), Tests panel Sample (examples pass/fail after run) / Hidden (counts after submit, never input).
      SQL workspace (`LearnSql.tsx`) unaffected: keep "Reset query" and schema.
Tests: LearnWorkspace.test (chips, predict flow incl. contest hidden, accordions gating, solutions locked/off/list/share, tabs keyboard, draft tabs
migration, fullscreen/Esc, tests panel, SQL regression, 5 states, phone, axe); contest/exam suites unchanged (CodeEditor additive).
Budgets: `LearnWorkspace-*.js` 15 → likely ~20: move extras/solutions/predict into a lazy sub-chunk (`problem-extras-*.js` new line) before raising;
`CodeEditor-*.js` ≤240. Visual: `learn-workspace-{1440,390}-*`, `learn-workspace-wa-1440-*`, `learn-workspace-editorial-1440-dark`, `learn-sql-workspace-*`,
`learn-sql-wa-*`.
Done: problem page shows every extra correctly gated, editor tools work, SQL unchanged; checks green.
Risks: shared CodeEditor (contest frozen) → prop strictly optional with default no-op; workspace chunk size.

## 11. L7: console Form editor + peer-solution moderation + pictures (`claude/tp1-l7`)

Items: P29b-lite (TP1 "problem extras = P29 Form fields", "lesson editor me video aur TOC"), moderation for #43, P28 (only if O28 bucket live).
Owned: `console/src/components/ContentForm.tsx` (+ `content-form/*.tsx` per type), `PeerSolutions.tsx`, `MediaLibrary.tsx`, their css/tests,
`api/src/media-admin-routes.ts`(+test) (P28 only), marker block L7.
Checklist:
- [ ] Form for **dsa/sql extras** (on existing items): per-language fields (English / Hinglish Seg) for hints list (1-5), video URL, companies claims,
      level, similar (slug picker from L6 list), doubts, follow-ups, facts, now-your-turn MCQ (4 options, answer, why); writes the item JSON and saves
      through L6's draft route (same 409/gates). New DSA/SQL items stay bundle/JSON (P29c later).
- [ ] Full Form for **lesson** (sections list kind/heading/body/code, quiz, `video_url` both languages, est_minutes, outcomes; TOC preview from
      `sections[].heading`) and **mcq**.
- [ ] `PeerSolutions.tsx`: list per problem, hide/unhide with reason, `Gate` (content:review, 2FA); audit words.
- [ ] P28 (only if O28 live; otherwise add row to "Ruka hua kaam" and skip): admin routes over `ContentMediaStore` (media-store.ts:480-634: library,
      uses, rename + default alt en/hi-Latn, retire, hide use, block, remove-unused), upload through the existing child-process encoder; `MediaLibrary.tsx`
      grid with 64 px signed thumbs, alt per language, uses, picker Drawer used by ContentForm.
Tests: form ↔ JSON round-trip (unknown fields preserved), validation messages, Hinglish-only edit, moderation permissions, axe; e2e extend
`content-edit.spec.ts` (form edit extras → publish → learner sees them).
Budgets: `ContentForm-*.js` 8, `PeerSolutions-*.js` 4, `MediaLibrary-*.js` 5. Visual: console form/moderation shots.
Done: owner can author problem extras and lessons (EN + Hinglish) without JSON; staff can hide a peer solution; checks green.
Risks: JSON round-trip losing fields (always edit the parsed item object, never rebuild from form state alone).

## 12. L5a: dashboard (`claude/tp1-l5a`)

Items: #7 POTD card + countdown, #20 greeting, #22 pin subjects, #23 promo cards, #25 popular topics, #27 level donut.
Owned: `web/src/learn/Aaj.tsx`, `Aaj.test.tsx`, `LearnToday.tsx` (+test), `LearnPotd.tsx`, `learn-potd.css`, new `potd-card.tsx`, `pins.ts`,
`promo-card.tsx`, `popular-topics.tsx`, `api/src/learn-home.ts` + `learn-home-routes.ts`(+test), `store/src/learn-counts-store.ts`(+test),
console `LearnSettings.tsx` (promos, popular topics, patterns list editors; lazy sub-component `LearnPromos.tsx` if the chunk grows), marker block L5a.
Checklist:
- [ ] `PotdCard` (small own file, not the LearnPotd chunk): title, level chip, solved tick, countdown to IST midnight computed client-side ("x h y m left",
      no ticking seconds under reduced motion, aria-live off), "Solve now"; in Aaj rail (full app) and LearnToday (launch mode, add a rail/aside there),
      top of LearnPotd; hidden when `potd` screen off or `home.potd` null.
- [ ] Greeting: late-night band (0-4 h IST, our words) + one sub-line; IST hour (site is India).
- [ ] Pins: device list of catalog nodes with `meta.pinnable` (+ admin default pins), dashed "+ Pin a course" card, add/remove dialog, pinned cards with
      progress; migrate the single "follow course" key into the list. Server storage = TP5/0104.
- [ ] Promo cards from `config.promos` (card hidden if its `screen` is off), count from `GET counts` (null → no number), no avatars.
- [ ] Popular topics: `config.popularTopics` order (empty → computed by API: tag/pattern problem counts + 30-day accepted submissions + catalog minutes),
      cards link to `practice?topic=<tag>` (URL param read added by L5b).
- [ ] Level donut: `useProgress()` `bySubject` (DSA default, Seg per subject), `config.levelNames`, S0c `Donut`; Aaj rail + LearnToday.
- [ ] API: `GET counts` (learners, plans, solvedTotal, problems, lessons; each `socialProof`; cached 5 min per org), `GET topics`.
- [ ] Console: promos list editor (≤6, screen picker, count picker, preview), popular topics order, patterns list (name + words) editor.
Tests: Aaj/LearnToday (greeting bands with fixed clock, POTD countdown across midnight IST, screen-off hides card, pins add/remove/migrate,
promo floor, donut legend text), counts floor tests (49 → null, 50 → 50), topics query, console editors with axe.
Budgets: `LearnToday-*.js`, `LearnApp-*.js` ≤11.5 (nothing new in shell), `LearnPotd-*.js` ≤5, `data-*.js` ≤18, `LearnSettings-*.js` 3 → raise or split.
Visual: `learn-launch-aaj-1440-{dark,light}`, `learn-aaj-*`, `learn-potd-{1440,390}-*`. Done: dashboard bits all live, admin-controlled, real numbers only.
Risks: counts queries on big tables (use cached counts; EXPLAIN); LearnToday rail changes launch layout (owner sees baselines).

## 13. L5b: practice list, companies, search (`claude/tp1-l5b`)

Items: #3 global search + streak flame, #51 practice 3 views, #52 top companies panel, #53 SQL list regression; POTD bulk fill (admin #7).
Owned: `web/src/learn/LearnProblems.tsx`, `learn-problems.css`, `LearnProblems.test.tsx`, `search.tsx`, `top-streak.tsx`, `api/src/learn-search.ts`
+ `learn-search-routes.ts`(+test), `store/src/learn-search-store.ts`(+test), `api/src/patterns.ts` (read `config.patterns`, authored `extras.patterns`
wins), `api/src/prep-community.ts` (real `asked` already from S0b; add `region`; switch `companies()` from `problemsByIds` to `problemBriefsByIds`,
prep-community.ts:283), `store/src/prep-community-store.ts` (region), `api/src/prep.ts` + `prep-routes.ts` (POTD fill only), console `PrepAdmin.tsx`
(company region field, POTD bulk fill form), marker block L5b, e2e `learn-practice.spec.ts`, `keyboard.spec.ts`, `learn-shell.spec.ts`.
Checklist:
- [ ] Search API: per type one query, rank exact > prefix > `ts_rank('simple')` (map-problem §3.2), ILIKE fallback, published only, titles of premium
      lessons searchable (body still locked), contest-only problems never, types whose screen is `off` dropped, `textLang` titles, rate limit.
- [ ] `search.tsx`: grouped results (Pages / Courses / Lessons / Problems / Topics / Companies), debounce, recent items (device), empty query = screens
      (today), loading/error rows, offline = screens only + note; combobox semantics kept (`SearchDialog`).
- [ ] `top-streak.tsx`: Flame + `home.streak` for signed-in learners, links to `potd` (or `plan`), hidden signed out and in states where config hides it.
- [ ] Practice: view Seg All / By company / By pattern / Most asked (`asked`), progress card (Donut, `bySubject`), "+N more" for companies/topics,
      bookmark column (`useLists`), URL params `?view=&topic=&company=&pattern=&level=`, 10/25/50 page size; phone cards. SQL mode unchanged except
      view params.
- [ ] Companies panel: rail ≥1180 px / collapsible section on phone, search, Global / India toggle (`region`), chips with counts setting the filter, logos.
- [ ] POTD bulk fill: `POST /practice-admin/potd/fill` (skip filled days, −30…+60 window like `prep-routes.ts:1184-1216`, audit `prep.potd_set`), console
      form + "N empty days in the next 30" warning.
Tests: search store/service (ranking, escaping, Hinglish title, screen-off types dropped, premium/contest rules, rate limit), LearnProblems (views, URL
params round-trip, panel toggle, SQL regression, phone, axe), search.tsx keyboard, PrepAdmin region + fill, e2e practice/keyboard/shell.
Budgets: `LearnProblems-*.js` 5 → ~8 (raise with reason), `LearnApp-*.js` 11.5 (search.tsx must be lazy-loaded on open: new `search-*.js` line),
`PrepAdmin` chunk line. Visual: `learn-problems-{1440,390}-*`, `learn-sql-{1440,390}-*`, `learn-menu-*` and every top bar if the flame shows
(signed-in shots only).
Done: Ctrl+K finds courses/lessons/problems/topics/companies; practice has 3 views + companies panel; admin can set regions, patterns, POTD in bulk.
Risks: top-bar change touches many baselines (coordinator regenerates once); search load (cache + rate limit; GIN indexes from 0100).

---

## 14. Integration order and coordinator duties

Order into `claude/tp1-int`: S0 (seam) → L1 → L2a → L6 → L2b → **PR-A** → L4a → L3 → L4b → L7 → L5a → L5b → **PR-B**.
Per merge: resolve marker blocks / openapi / bundle-budget, `npm ci` if lockfile moved, `flock … npm run check`, `build:clients`, `budget`,
`openapi` (commit regenerated `docs/openapi.json`), push. Then:
- **Tracker (same PR):** TUF-PARITY-PLAN §2 rows 3, 7, 20, 22, 23, 25, 27-41, 43-45, 47-53 learner/admin columns; PREP-TRACKER rows 142g (P17/P26/P29a
  ✅/🟡 with what is missing: P27, P30-P33), 142u (UI English + console English, CL5 Backlog row 29 → ❌ "owner 16 Dec", row 65 CL5 part), TP row 553
  status, "Ek nazar me" counts, "Kahan" paths; Build log line per PR (newest first); "Ruka hua kaam": P28 (O28 bucket) if skipped, peer-solution listing
  (owner yes + DPDP, setting off), video hosts beyond defaults, legacy practice-site i18n question.
- **Faisle:** items of §1 C0 + 0100 nuance ("format carries extras; 0100 is a one-column live projection + reactions/shares/region") + catalog
  default fallback + "promos in config".
- **Docs:** TUF-PARITY-PLAN.md:16 and §4 TP1 ("3 bhasha" → chrome EN, content EN+HG), :299; DESIGN-SYSTEM.md:362-365, 392, 422, 424; NEXT-UI.md
  status table (P09, P11, P12, P18, P19, P21, P22, P23 exist; P17/P26/P29a now built); CONTENT-FORMAT v1.2 (S0b); LEARN-HANDOFF §5/§3 after each wave.
- **Baselines:** label `visual-update`, CI artifact (hosts `productionresultssa0`-`40` allowed), review every changed PNG against the lane's list, commit,
  give the owner links to hub, sheet, lesson, workspace, console catalog/content.
- **Deploy:** after merge, Deploy API (0099/0100), then the L4a extras reproject from Actions → Content import (VM): `reproject = extras-dry-run` (count) → `extras-only` (write) → `extras-dry-run` (expect 0) → `only` (text reproject: the extras' Hinglish is in `translations`; docs/STAGING.md), staging smoke: `/catalog`,
  hub, sheet, problem with extras, search, console seed → edit → publish.
- **Limits:** check `get_session` rate_limit_info at each wave boundary; at 90 % stop, push every worktree, update LEARN-HANDOFF §5 with branch heads
  and the next lane.

## 15. TP1 Done (whole phase)

Owner, from the console only, can: seed or create a hub/roadmap/course/sheet with sections and items, write titles/About/FAQ in English + Hinglish,
reorder by drag/keyboard, author problem extras and lessons (video, sections) in both languages, publish (2FA), and see it on Learn: hub tabs + timeline,
course cards with real meta, 2-level sheet with level progress/focus mode/About-FAQ, 3-pane lesson with TOC/% read/like, problem page with extras,
editor tools, peer solutions (when switched on), dashboard bits, practice views/companies, global search. UI English only; no hard-coded catalog in web;
every count real or hidden; all checks + visual baselines green; merged and deployed to staging.

## 16. Slips to later TPs (default; say so in tracker)

- P27 lifecycle, P30 versions/rollback/review rule, P31 bulk/export, P32 tests tab, P33 approvals, legacy-editor 409 `managed_by_content` (need P10 +
  a migration number outside 0097-0109 reservation → owner/planner): **after TP1**.
- P28 picture library if O28 bucket not live → "Ruka hua kaam".
- Bug report table/flow (#40/#48 "bug") → TP5 (0105); TP1 only `mailto:` when `supportEmail` set.
- Discussion tab (#42) → TP2; peer solutions **listing** visible only after owner turns `peerSolutions` on (DPDP).
- Guide Me / AI explain → faisla 4 ("Soon").
- Pins on the server → TP5 (0104). Typo-tolerant search (pg_trgm) → later, only if the migrate role may create extensions.
- POTD "N solved today", sheet share image (SVG card), per-subject donut carousel beyond a Seg → nice-to-have, slip if a lane runs long.
- New DSA/SQL items by Form (P29c) → after TP1 (bundle/JSON covers it).

## 17. Owner questions (none block TP1 start; defaults used)

1. Video hosts (TUF-PARITY §6 #11): default embed YouTube-nocookie + Vimeo player only, others open as external link. 
2. Peer solutions (DPDP, under-18): default built but switched off; owner turns on in Learn settings.
3. Problem companies to learners: default staff reports only (as the list today); content claims shown in console.
4. Authored hints 2..n: default free (AI tutor stays "Soon").
5. Level names: default Easy/Medium/Hard, renamable in Learn settings.
6. Console sign-in tagline "परीक्षा" (`SignIn.tsx:104`) and the legacy practice site / exam i18n (11 languages): default untouched in TP1 (exam UI is
   out of "Learn + console chrome"); ask once.
7. **Blocking only P28:** O28 pictures bucket on staging (+ encoder self-test).
