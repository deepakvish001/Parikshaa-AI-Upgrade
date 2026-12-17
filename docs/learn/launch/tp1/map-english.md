# TP1 map: language system for the 16 Dec rule (UI English only; content EN + Hinglish)

Rule (PREP-TRACKER Faisle "Platform ki bhasha", 16 Dec): Learn + console chrome (menus, buttons, labels, messages) English only;
content (lessons, problems, editorials, quiz) English + Hinglish; no Devanagari Hindi UI or content.

## 0. BLOCKER: branch is behind main

- `claude/learn-v2` (local = origin, `8bd0b85a`) is **46 commits behind `origin/main` (`ea947133`)** and does NOT contain
  TP0 #152 / #153: no `packages/store/migrations/0097_learn_settings.sql`, `0098_learn_announcements.sql`,
  `api/src/learn-settings*.ts`, `api/src/learn-announcement*.ts`, `core/src/learn-config.ts`, `core/src/learn-announcement.ts`,
  `web/src/learn/LearnBanner.tsx`, `console/src/components/LearnSettings.tsx` / `LearnAnnouncements.tsx`, `console/src/learn-nav.ts`.
  `git merge-base --is-ancestor origin/main HEAD` = false. **Merge `origin/main` into `claude/learn-v2` before any TP1 lane.**
- All file:line refs below are against `origin/main` `ea947133` (snapshot extracted to
  `/tmp/claude-0/s/027256282925/scratchpad/tp1/main/`).

## 1. What EXISTS (do not rebuild)

### 1a. Learn chrome is already English at runtime
- `web/src/learn/text.ts:20` `type LearnLang = "en" | "hg" | "hi"`; `:22` `pick()`; `:25-29` `useLearnLang()` hard-codes `lang = "en"`
  (owner decision 5, 3 Dec, tracker row 142u). `t(tri)` always returns `tri[0]`.
- `web/src/learn/context.tsx:9` `LearnState.lang: LearnLang`, `:10` `t: (tri: Tri) => string`.
- `web/src/learn/LearnApp.tsx:185` uses `useLearnLang`; `:321/:346/:378` wrappers carry `lang="en"`; `:100-102` comment: app
  language (i18n.tsx, `parikshaa.language`) never reaches Learn. No language item in the top bar / ⋯ menu / onboarding chrome.
- `web/src/learn/screens.ts:32` `type Tri = readonly [en: string, hg: string, hi: string]`.
- e2e guard already exists: `e2e/tests/learn-ai-soon.spec.ts:19,32,82` (chrome outside `data-content` holds no Hinglish word).

### 1b. Tri payload still shipped (dead HG/HI strings)
Non-test files in `web/src/learn/`: **1,083 three-string array literals, ~1,070 of them `Tri`s; ~94 KB raw of HG+HI text**
(UTF-8; Devanagari is 3 B/char). Devanagari lines per file (main): LearnPlan 158, LearnWorkspace 128, text.ts 125,
LearnSahayak 68, LearnAptitude 60, LearnMine 59, LearnLesson 56, LearnCourse 55, LearnProblems 41, screens.ts 37,
LearnSheet 36, CodeRun 35, LearnRevise 34, LearnPotd 30, LearnAccount 28, LearnEditorial 27, courses.ts 18,
launch-course.ts 13, LearnSql 12, visuals.tsx 10, TextLang.tsx 2, text-lang.ts 2, choice.tsx 2, Aaj.tsx 1 (+ LearnBanner new on main).
Tri counts per file: LearnPlan 160, LearnWorkspace 131, text.ts 129, LearnSahayak 68, LearnAptitude 64, screens.ts 61,
LearnMine 59, LearnLesson 56, LearnCourse 55, LearnProblems 41, LearnSheet 37, CodeRun 36, LearnRevise 34, LearnPotd 29,
LearnAccount 28, LearnEditorial 27, courses.ts 20, launch-course.ts 13, LearnSql 12, visuals.tsx 12, TextLang 4, choice 2, text-lang 2.

**NOT Tris (a codemod must skip them):** `LearnApp.tsx:145`, `LearnAptitude.tsx:138`, `LearnPlan.tsx:212`, `LearnSheet.tsx:90`,
`LearnWorkspace.tsx:472`, `data.tsx:152`, `launch.ts:61`, `visuals.tsx:217,285` (id lists). Tris without Devanagari that ARE Tris:
`CodeRun.tsx:94`, `LearnAptitude.tsx:130,134,135`, `LearnPlan.tsx:42`, `LearnWorkspace.tsx:138,199`, `TextLang.tsx:24,25`,
`courses.ts:186,187`, `screens.ts:77`.

### 1c. Dead chrome-language branches (lang is always "en")
- `Aaj.tsx:9,32-42` (`HINGLISH_DAYS`, `LOCALE`, `longDay/shortDay/when(…, lang)`), uses at `:140,:297,:374`.
- `LearnPotd.tsx:8,67-68` (`LOCALE`, `WEEK: Record<LearnLang,…>`), `:157`.
- `LearnMine.tsx:12,155,158`; `LearnPlan.tsx:13,219-221,228,1015` (`slice(0, lang === "hi" ? 4 : 2)`).
- `LearnWorkspace.tsx:731,742` (`client.hint(slug, lang === "hi" ? "hi" : "en", …)`), `:873` (`hi-IN` date).
- `LearnAptitude.tsx:745,748`; `LearnCourse.tsx:674` (reads `lang`).
- `LearnSahayak.tsx:304` (`replyIn = lang === "hi" ? "hi" : "en"`), `:429` (`lang === "hg" ? LS.inEnglish`).
- `LearnApp.tsx:1027-1032` `findScreens` searches all three Tri slots (`[...screen.title, …]`).
- (`LearnEditorial.tsx:327,735` `lang` is the CODE language from useCourse: not this.)

### 1d. Content reading language: already EN + Hinglish only
- core: `core/src/text-language.ts:13` `TEXT_LANGUAGES = ["en", "hi-Latn"]`, `:21` `isTextLanguage`. No Devanagari content language
  exists anywhere in Learn's content pipeline. `content/` (37,497 files): **0 files with Devanagari**.
- api: `content-view.ts:43-53` `?textLang=` (`en|hi-Latn`) + `textLanguage/textLanguages`; `practice-routes.ts:47,390,410`;
  `content-publish.ts:148-155,343-344,1015-1017`; `content-text.ts:70` `REQUIRED_TEXT_LANGUAGES = []`, `:89` names;
  `content-rules.ts:80-90` Hinglish headings. Nothing to change.
- web: `practice/client.ts:83` `TextLanguage = "en" | "hi-Latn"`; `learn/text-lang.ts` (store `parikshaa.learn.text`,
  `useTextLang`, `langOf`, `servedIn`, `shownIn`, `TEXT_MISSED` Tri at `:100-113`); `learn/TextLang.tsx`
  (`TextLangSwitch` EN|HG on kit `Seg`, `OneLangNote`; `TL` Tris `:23-28`, `BOTH :30`).
- Switch placements: `LearnLesson.tsx:443`, `LearnEditorial.tsx:380`, `LearnWorkspace.tsx:580,627`, `LearnAptitude.tsx:574`,
  onboarding `LearnPlan.tsx:372 READING, :689` (+ copy `:102-103`). Readers: `data.tsx:39,294-310`, `LearnProblems.tsx:159`,
  `LearnLesson.tsx:644`, `LearnEditorial.tsx:670`, `LearnAptitude.tsx:249`, `visuals.tsx:210`, `LearnBanner.tsx:67`.
- e2e: `e2e/tests/learn-bilingual.spec.ts` (EN|HG switch, `hi-Latn`, failure fallback) and `e2e/visual/learn.visual.ts:476-530`
  (+ baseline `learn-editorial-1440-light-hg.png`). These stay valid under the new rule.
- **Gaps (not built):** no "Reading language" in Learn account settings (`LearnAccount.tsx` has none); choice is device-only
  (localStorage), not saved to the learner; no admin control to turn Hinglish off.

### 1e. Announcements (TP0, 0098) are three-language
- SQL `store/migrations/0098_learn_announcements.sql:2,20-23` text/link label jsonb `{"en","hg","hi"}` (comment says 3 languages).
  Applied on staging: do not edit.
- core `core/src/learn-announcement.ts:3-9` doc; `:15` `ANNOUNCEMENT_LANGS = ["en","hg","hi"]`; `:19` `AnnouncementText`;
  `:74` `EMPTY_ANNOUNCEMENT_TEXT`; `:96-103` per-lang checks (en required); `:129` `trimText`; `:144-146` `missingLanguages`;
  `:177-180` `announcementIn`. Test `core/src/learn-announcement.test.ts:65-67,99-100`.
- api `api/src/learn-announcements.ts:93` diff per lang (audit); test `api/src/learn-announcements.test.ts:35,64-69,82`.
- console `console/src/components/LearnAnnouncements.tsx:21,29,38-47 (problem text per lang), 119 (copy "Hinglish and Hindi can
  follow"), 197-203 ("All three" / "Missing: …" pills), 245-256 (three inputs, Hindi `lang="hi"`), 291-305, 313`;
  test `LearnAnnouncements.test.tsx:24,74-109,117-125,150-159,180`.
- web `web/src/learn/LearnBanner.tsx:3,43 (READ_AS hi→"hi"), 67-68` (shows `hg` when learner reads Hinglish);
  test `LearnBanner.test.tsx:26-27,101-123`; `learn/text.ts` main adds `T.announcement`, `T.closeAnnouncement` Tris.

### 1f. learn_settings (0097)
- `core/src/learn-config.ts` (201 lines) and 0097: screens on/off/Soon, order, streak/coin rules. **No language field.**
  Web consumes via `screens.ts navScreens(config)`; console `LearnSettings.tsx`.

### 1g. Console chrome has a Hindi mode (CL5 / "Console Hindi me", tracker Backlog row 29, row 65, Faisle line 447)
- `console/src/language.ts` (whole file: `ConsoleLanguage "en"|"hi"`, key `parikshaa.console.language`, lazy `import("./hindi.ts")`,
  sets `documentElement.lang`, `t(phrase)`).
- `console/src/hindi.ts` (114 lines, 59 Devanagari) incl. TP0 Learn-group tab names.
- `console/src/App.tsx:241` `useConsoleLanguage()`; ~10 `t(...)` uses in App.tsx; **toggle button `:660-668`** ("हिन्दी"/
  "Show the console in English"); `:1021` passes `t={t}` to Practice.
- `console/src/components/Practice.tsx:73,79-80,88,91` (`t` prop for tab strip).
- `bundle-budget.json:143` `"hindi-*.js": 5` (bundle-budget.mjs:31 FAILS on a pattern that matches nothing: remove with the file).
- tests `console/src/App.test.tsx:590-600` and `:1121-1131` (click "कंसोल हिन्दी में दिखाएँ").
- e2e `e2e/screenshots/college.shots.ts:11,177-199` (console in Hindi screenshot step).
- Visual: 31 `e2e/visual/__screenshots__/console-*.png` include the header button: removing it needs a visual-update run.
- NOT chrome (leave): `QuestionFields.tsx:343-358` exam question translations (`ContentLocale` hi, mr, …) and
  `App.test.tsx:787-799`; `components/kit.test.tsx:365` (Seg fixture); `SignIn.tsx:100` (exam marketing line), `:104`
  "परीक्षा · Built for Indian institutions" (brand wordmark tagline: owner question, DESIGN-SYSTEM §lockups line 58).

### 1h. Exam / old practice site i18n (out of Learn; report only)
- `web/src/i18n.tsx` (641 Devanagari lines; `Language` = en, hi, bn, ta, te, mr, gu, kn, ml, pa, or at `:17`), `locales/*.ts`,
  `components/Tools.tsx` DisplayMenu language choice (also used by the OLD practice site `practice/PracticeApp.tsx:12,231,563`),
  `practice/prep-text.ts` (en + hi, 370 Devanagari lines), `practice/community-text.ts` (133), `practice/prep-nav.ts` (13),
  `CommunityPages.tsx:736` + `api/src/achievement-card.ts` (Hindi card), `api/src/privacy.ts` (42).
- api Sahayak `replyIn: "en" | "hi"` (Devanagari) `api/src/sahayak.ts:141-166,369-520`; Learn only ever sends "en".
- Exam visual baselines `candidate-*-hi.png`, `e2e/tests/language.spec.ts`, `accessibility.spec.ts:29`. **Do not touch in TP1.**
  Owner question only if "poora platform" is meant to include the legacy practice site (it is superseded by Learn v2).

## 2. MISSING / to change (minimal safe set)

### S0-a Learn: collapse Tri to English (no rendered change; English tests + Learn baselines unchanged)
1. `screens.ts:32` `export type Tri = readonly [en: string];` (keep the name and `t()` so call sites do not change).
2. Mechanical codemod over `web/src/learn/*.ts(x)` non-test: `[a, b, c]` → `[a]` only where it is a Tri (3rd has Devanagari, or
   listed Tri at 1b); skip the 9 non-Tri arrays in 1b. `npm run typecheck` catches any miss (a 3-tuple in a Tri slot errors).
   One commit, ~1,070 lines; removes ~94 KB raw from Learn chunks (then tighten `bundle-budget.json` Learn lines after `npm run budget`).
3. `text.ts:1-30`: `LearnLang = "en"` (or delete `lang`), `pick` → `(tri) => tri[0]`; doc comment rewritten (16 Dec rule).
   `context.tsx:3,9` drop or narrow `lang`. Then delete dead branches in 1c (Aaj, LearnPotd, LearnMine, LearnPlan,
   LearnWorkspace 742/873, LearnAptitude 748, LearnSahayak 304/429 → replyIn "en"). Narrowing to `"en"` makes TS flag
   every `lang === "hi"` as no-overlap, so the compiler lists them.
4. `LearnApp.tsx:1027-1032` `findScreens`: search `t(title)`, `t(desc)`, id only.
5. Tests to edit: `LearnApp.test.tsx:95-107` (3-language + Devanagari + `pick("hi")`), `:275-277` (search "दोहराई"),
   `:308-313` (`tri[1]`, "प्रमाण"); `courses.test.ts:108-112`; `launch-course.test.ts:34-36`; `Aaj.test.tsx:13,60-62`
   (`longDay` hg/hi); `LearnSahayak.test.tsx:80,148-151` (`lang:"hi"` → `replyIn:"hi"`); `CodeRun.test.tsx:509` (`lang` in
   fake context if removed); `feature-names.test.ts` (scans Tris: still passes). Tests that set `parikshaa.language=hi`
   and assert English (`Aaj.test:217`, `LearnApp.test:318`, `LearnMine.test:270`, `LearnPlan.test:367`, `LearnRevise.test:171`,
   `LearnSql.test:292`, `LearnWorkspace.test:674`) STAY (they guard the rule).
6. Nothing to hide for Devanagari content: none can exist (core TEXT_LANGUAGES). Keep EN|HG switch and onboarding question.

### S0-b Console: English only
- Delete `language.ts`, `hindi.ts`; `App.tsx:241` → no hook (keep `t` as identity or inline strings), remove button `:660-668`
  and its CSS `.language-switch` if console-only; `Practice.tsx:73-91` drop `t` prop; optional one-time
  `localStorage.removeItem("parikshaa.console.language")`; `documentElement.lang` stays "en".
- `bundle-budget.json:143` remove `"hindi-*.js"`; `App.test.tsx:590-600,1121-1131` replace with "English only, a stored `hi`
  is ignored"; `e2e/screenshots/college.shots.ts:177-199` drop Hindi step; console visual baselines (31) via visual-update.
- Tracker: Backlog row 29 (CL5 Console Hindi) → ❌ (owner 16 Dec), row 65 CL5 part, Faisle "Console Hindi" (line 447) superseded.

### S0-c Announcements: English only (recommended; they are "messages" = chrome)
- No migration (0098 jsonb keeps `{en,hg,hi}`; old rows load). core: accept missing `hg`/`hi` (default ""), keep English
  required; delete `missingLanguages` and `announcementIn` (or return en). console `LearnAnnouncements.tsx`: one "Words" and one
  "Link words" input, no Missing/All-three pills, copy at `:119`; web `LearnBanner.tsx:43,67-68`: always `text.en` /
  `link.label.en`, `lang="en"`. Tests: core `:65-67,99-100`; console test `:24,74-125,150-159,180`; web banner test `:101-123`;
  api test only if the input schema changes (then `npm run openapi`). Record in Faisle that 0098's comment is outdated.
- Alternative if owner wants Hinglish announcements: keep `hg` optional (no missing flag) and show it to Hinglish readers;
  drop only `hi`.

### S0-d learn_settings (optional, "sab admin se control")
- Add `reading: { hinglish: boolean }` (default true) to `core/src/learn-config.ts` + `normalizeLearnConfig` (JSON, no
  migration); console `LearnSettings.tsx` checkbox; web: hide `TextLangSwitch` + onboarding question when off and force "en".

### Docs to fix with S0
- `docs/learn/launch/TUF-PARITY-PLAN.md:16` ("Teen bhasha … EN/HG/HI … har naye CMS me har bhasha ka field": now EN only for
  chrome/admin labels, EN+HG for content items only), `:299` (bundle "EN/HG/HI" → EN/HG).
- `docs/learn/DESIGN-SYSTEM.md:362-365` (`t(en, hinglish, hindi)`), `:392` (axe "English + Hindi"), `:422,:424` (en/hg/hi menu).
- NEXT-UI P26 / P29a already EN/HG only: no change. TP1 CMS slices (catalog 0099, problem extras, help, badges): content fields
  EN + optional `hi-Latn`; admin/chrome labels English; "missing language" flag = HG only on content.
