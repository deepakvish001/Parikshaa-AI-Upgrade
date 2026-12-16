# TP1 map: learner UI (packages/web/src/learn) vs TUF-PARITY-PLAN §2 items

Read-only map, 16 Dec 2026. Sources: TUF-PARITY-PLAN.md §2/§4, TUF-STUDY-DEC.md §1–§8/§20–§21, DESIGN-SYSTEM.md §7/§9, mock `docs/learn/mock-v3/app/src/screens/*`.

## 0. FIRST: base branch is behind main

- `claude/learn-v2` (HEAD `8bd0b85a`) does **not** contain #152 (TP0, `4f1f3caf`) or #153 (`ea947133`). `git merge-base --is-ancestor 4f1f3caf HEAD` fails. `git diff HEAD origin/main -- packages/web/src/learn` = 29 files, +814/−265 (learn_settings use, LearnBanner, SoonPage, feature-names test, unslop CSS).
- **Seam S0 / every lane must branch from `origin/main` (or merge it into learn-v2 first)**, else they rebuild TP0. All line refs below are **origin/main** (`ea947133`).
- TP0 pieces that exist on main and must be reused, not rebuilt:
  - `core/src/learn-config.ts`: `LEARN_SCREEN_IDS` (24 ids incl. `roadmap`, `sheet`, `practice`, `sql`, `potd`), states on/soon/off, `signIn`, `launch`, `freezesPerMonth`, `coins`, **`socialProofFloor` (default 50)** — use it for #23/#30/#33.
  - `web/src/learn/data.tsx:282` `useLearnConfig()` (localStorage-kept, 30 s stale); `launch.ts` `FULL_CONFIG`, `homeOf`, `launchShows`, `launchRoute`, `screenSetting`; `screens.ts` `navScreens(config)` + `soon` flag; `LearnApp.tsx:795` `Page` handles soon/signIn; `LearnCourse.tsx:812` `SoonPage`.
  - `core/src/learn-announcement.ts` + `LearnBanner.tsx` (one line banner; **no placement/kind field**, text is `{en,hg,hi}` record).
  - `feature-names.test.ts` (bans TUF feature names in Tri strings) — new strings must pass it.
- UI language today: `text.ts:25` `useLearnLang()` already returns `"en"` always; Tri tuples (`[en,hg,hi]`) remain everywhere: **~1,009 single-line Tri tuples** in learn/*.ts(x) (top: LearnPlan 159, text.ts 127, LearnWorkspace 122, LearnAptitude 60, LearnSahayak 57, LearnLesson 55, LearnMine 52, LearnCourse 51). Content languages are already EN + Hinglish only: `practice/client.ts:85` `TextLanguage = "en" | "hi-Latn"`, `TextLang.tsx` switch `EN | HG`.
  - **S0 recommendation:** do the Tri→string codemod (or `Tri` = `string`, `t` = identity) in S0 before lanes, so lanes write plain English and do not conflict on every `const X = {…}` block. `findScreens` (`LearnApp.tsx:1029`) searches all 3 Tri slots — simplify. `announcement` text becomes `en` only (UI chrome) or `en`+`hg` if treated as content: S0 decides. e2e `learn-bilingual.spec.ts` is content (Hinglish) — stays; `language.spec.ts` is exam Hindi — not Learn.

## 1. Per item: exists / mock / reference / gap / files

Legend: L = learner file (all under `packages/web/src/learn/` on main), API = `packages/api/src`, client = `packages/web/src/practice/client.ts`.

### #3 Global search + streak flame (M, TP1/TP2)
- **Exists:** Ctrl+K dialog searching **screens only**: `LearnApp.tsx:273-280` key handler, `:1029 findScreens`, `:1035 SearchDialog` (combobox/listbox, arrows, Enter, Esc). Side-bar search button `:464`, phone top-bar icon `:626`. Streak exists only in full-app Aaj rail (`Aaj.tsx:373 AajRail`, `.ln-streak` Flame + `h.streak` + freezes) — not in top bar, and not in launch mode (rail is `null` when `launch`, `LearnApp.tsx:305-311`).
- **Mock:** shell ⌘K palette = screens; no content search.
- **Reference (TUF §1):** top bar search icon + flame + count (0).
- **Gap:** (a) **no global search API** (no `/practice/:site/search` route; route list checked); need API `GET /practice/:site/search?q=` over courses/sheets (catalog 0099), lessons, problems (title/tags), topics, companies → grouped results; client method + `useSearch` hook; SearchDialog gains groups (Pages / Courses / Lessons / Problems / Topics / Companies), debounce, recent items, 5 states (empty query = screens as now; loading row; error row; offline note: search screens only). (b) Top-bar streak chip: `useHome()` (`data.tsx:240`, signed-in only) → Flame + `home.streak`, link to `potd` (or plan); hide signed out; hide when `potd` screen off? (owner rule: config decides).
- **Files:** `LearnApp.tsx` (TopBar `:591`, SearchDialog `:1035`), `text.ts` (T.search*), `icons.tsx` (Flame already exported), `client.ts` + `data.tsx` (search), API new `learn-search-routes.ts` (+ openapi), `fake-api.tsx` (route), `LearnApp.test.tsx`, e2e `learn-shell.spec.ts`/`keyboard.spec.ts`.

### #7 POTD card + countdown (S, TP1; admin ✅ schedule)
- **Exists:** `LearnPotd.tsx` full page (today + month calendar + freezes) at screen `potd` (off by default config). Header comment `LearnPotd.tsx:25-27`: "Not shown: countdown boxes, how many solved today, coins". `ends` text `:36` says "A new one comes at midnight, India time." Full-app Aaj rail shows POTD as an agenda row (`Aaj.tsx` `Agenda` with `h.potd`), not a card. Launch Aaj (`LearnCourse.tsx:663 LaunchToday`) shows **no POTD at all**.
- **Mock:** `compete.tsx:38 PotdBody` with `useCountdown` (`lib/core.tsx:187`), "Ends in" hh:mm:ss boxes, "Solve now"; today rail has a POTD card.
- **Reference (TUF §1/§6):** right-rail card "Problem of the day ↗" + clock chip "21 hrs left" + "Solve Problem".
- **Gap:** reusable `PotdCard` (title, level chip, solved-today tick, **countdown to IST midnight computed client-side from `PotdView.date`/`Home.today`** — no backend needed; `aria-live` off, text "x h y m left", reduced motion = no ticking seconds), placed in Aaj rail (both full and launch Aaj) and top of `LearnPotd` page. Card hides when `potd` screen is off (config) or `home.potd === null` (empty state "No problem scheduled today" only on POTD page). "N solved today" needs API count + floor → optional.
- **Files:** new `potd-card.tsx` (small, avoid pulling LearnPotd chunk into shell), `Aaj.tsx` AajRail, `LearnCourse.tsx` LaunchToday (needs a rail: `LearnApp.tsx:305` currently `!launch` only), `LearnPotd.tsx`, `learn-potd.css`.

### #20 Greeting (S)
- **Exists:** `Aaj.tsx:45 greeting(hour)` → `text.ts:128-130` morning/afternoon/evening; used in `Aaj.tsx:163` and `LearnCourse.tsx:694` (LaunchToday, signed in only).
- **Reference (TUF §6):** time-aware incl. late night ("Still up, <name>?" + line).
- **Gap:** add late-night band (e.g. 0–4 h: our own words "Late night, {name}." + one-line sub) and an optional sub-line; IST vs device hour (currently device `new Date().getHours()`). Tiny; fold into L5.
- **Files:** `Aaj.tsx:45`, `text.ts`, `Aaj.test.tsx`.

### #22 Pin subjects (S; admin ⬜)
- **Exists:** "follow one course" on device: `courses.ts` `rememberCourse`/`rememberedCourse`/`pickCourse` (localStorage via `flag.ts deviceStore`); LaunchToday "Change course" link (`LearnCourse.tsx:~770`).
- **Reference (TUF §6):** "Pin your subjects" dashed "+" card on dashboard; pinned subjects as cards.
- **Gap:** multi-pin (courses/sheets from catalog) list, add/remove dialog, pinned cards with progress on Aaj. Storage: device now (no prefs table until 0104/TP5) — or a catalog-side "learner pins" table (not reserved; 0104 is learner prefs, TP5). Recommend device storage now, migrate in TP5. Admin: which catalog items are pinnable/default pins → catalog flag.
- **Files:** `courses.ts` (or new `pins.ts`), `LearnCourse.tsx` LaunchToday + `Aaj.tsx` Day, `learn-course.css`.

### #23 Promo cards (S, "plans created" real + floor)
- **Exists:** nothing. `socialProofFloor` exists in config (`learn-config.ts`). Announcement = 1 banner line (`LearnBanner.tsx`), no card/placement.
- **Mock:** none (today has "Make my own" plan CTA only).
- **Reference (TUF §6):** planner promo card "N plans created" + avatars + "Build my plan →".
- **Gap:** promo card CMS (plan says "Promo CMS, 0098 ka hi hissa"): extend announcement model with `placement: "banner" | "aaj-card"`, title/body/cta, optional `count: "plans" | "learners" | null` (server computes real count; hide if < `socialProofFloor`). No fake avatars (DESIGN-SYSTEM §9). Card hides when its target screen is off (e.g. `plan` off → no plan promo).
- **Files:** `core/src/learn-announcement.ts` (+ store/API, migration amendment needs care: 0098 already shipped → new migration or JSON column extension; **0098 is applied on staging**, so a column add needs a new number from 0099–0109), `LearnBanner.tsx` or new `PromoCard`, Aaj/LaunchToday, console announcements page.

### #25 Popular topics (S)
- **Exists:** topic chips with counts on practice list (`LearnProblems.tsx` `.lp-topics`, counts from `useProblems` tags). Nothing on Aaj.
- **Reference (TUF §6/§3.5):** row of topic cards (icon, name, "N topics", "N hrs", "Explore →"); hub "Master one topic" chips + "+12 more" + "Search topics".
- **Gap:** "Popular topics" section on Aaj (both modes) and hub: cards from catalog (topic → its sheet section) or computed from problems tags (count + sum estMinutes needs TrackItem minutes; ProblemSummary has no minutes). Admin control: catalog "featured topics" order. Link target: `practice?topic=<tag>` — **practice page has no URL param for topic yet** (`LearnProblems.tsx` state-only filters) → add query param read.
- **Files:** `LearnCourse.tsx`/`Aaj.tsx`, `LearnProblems.tsx` (topic from `?topic=`), catalog API.

### #27 Level-wise donut (M; "apne level naam")
- **Exists:** sheet header `Ring` (total) + per-level `Meter` strip `LearnSheet.tsx` (`ls-levels`, easy/medium/hard tones tick/coin/red + lessons). Problem levels are `easy|medium|hard` (`client.ts:42`), words `text.ts:157-159`. Kit has single-value `Ring` (`brand/kit.tsx:595`) and `Meter` (`:637`); **no multi-segment donut**.
- **Mock:** `lvl-strip` on sheet; no donut.
- **Reference (TUF §6):** "progress" donut 0/1479 split by 3 levels with carousel dots (one per subject).
- **Gap:** a 3-segment donut (SVG, each segment labelled in text, not colour only: legend "Easy 3/40 …"), on Aaj rail + practice page; per-subject carousel optional (Seg of sheets). Level **names**: keep Easy/Medium/Hard (TUF's Basic/Core/Pro banned) — if owner wants custom names, add `levelNames` to learn_settings (admin control). Data: needs per-level totals/done across a sheet or all problems: `useProblems()` (status per problem) gives it client-side for "all problems"; per sheet from `useTrack`.
- **Files:** new kit `Donut` in `packages/brand/src/kit.tsx` + `kit.css` (brand shared → console/exam bundles unaffected unless imported) or local `learn/donut.tsx`; Aaj rail, `LearnProblems.tsx`, `LearnSheet.tsx`.

### #28 Hub tabs (M) and #29 Roadmap timeline + cards (L)
- **Exists:** screen `roadmap` in `screens.ts` (group learn, icon Route) → **placeholder** (`LearnApp.tsx:858-877` "opens soon" Empty), off by default. Courses page `LearnCourse.tsx:432 Courses` (chips by kind + language, book covers, `courses.ts COURSES` hard-coded 8 courses). Baselines `learn-roadmap-{1440,390}-{dark,light}.png`, `learn-roadmap-1100-dark.png` show the placeholder.
- **Mock:** `learn.tsx:160 RoadmapBody` — role `Seg` (Product SDE / Service SDE / Frontend / Backend / Data analyst), zig-zag node path on `paper-grid` (`rd-row`, `rd-spine`, `rd-dot` done/now/next/optional), side chips, Drawer with "Why it matters", ring %, "Inside" list, "I know this" + "Start learning"; legend. `learn.tsx:60 CoursesBody` covers.
- **Reference (TUF §3, §20):** hub tabs (DSA / Core CS / System design); headline + real count; vertical timeline, each step = section with cards: language cards (one open, others "Soon" dashed), sheet card ("Most popular" tag, N problems, Open), list cards, topic chips + search, company chips + search; Core CS cards "modules · topics · quizzes · hrs".
- **Gap:** whole hub page driven by **catalog 0099** (hub → roadmap → step → card(course|sheet|list|topics|companies)); learner `Hub` component: tabs (`Seg` or tablist with arrow keys; on phone a scrollable tab row), headline/sub/count (count hidden below floor), timeline (`<ol>` with step dots; cards grid → 1-col cards ≤860 px), "Soon" cards (from catalog item state), signed-out view. Decide route: reuse `roadmap` screen id (already in `LEARN_SCREEN_IDS`, admin can turn on) with sub-routes `roadmap/<hub>`; `SUB_ROUTE` (`screens.ts`) lacks `roadmap` → add. Role roadmap (mock) = one hub tab type. 5 states: first-time (no progress), empty hub ("nothing published"), loading skeleton, error, offline.
- **Files:** new `LearnHub.tsx` + `learn-hub.css` (new lazy chunk → **new budget entries** `LearnHub-*.js/.css`), `screens.ts` (SUB_ROUTE), `launch.ts` (`LAUNCH_SUB` if hub sub-addresses must open in launch shell), `LearnApp.tsx` LAZY map `:57`, client/data (`catalog`), fake-api, `courses.ts`/`launch-course.ts` (replaced by catalog data; keep `COURSE_IDS` in `launch.ts:~60` in sync or derive).

### #30 Headline + counts (S, real + floor)
- **Exists:** Courses header `LearnCourse.tsx:457-460` (eyebrow, title "Learn anything you'll be asked.", sub). No counts.
- **Gap:** counts (learners, problems, lessons) from API; learner count shown only if ≥ `socialProofFloor` (config). Copy and counts per hub from catalog (admin-editable headline, EN only UI; content in EN+HG? headline is UI → EN).
- **Files:** `LearnCourse.tsx` / new hub, catalog API returns `counts` with server-side floor applied.

### #31 Course card meta (S)
- **Exists:** `LearnCourse.tsx:130 CS.meta` "{lessons} lessons · {problems} problems" in `CourseCard` `:519-531`; range "Stages A–B" + partial line. `CourseView` (`courses.ts:266`) has `lessons`, `problems`, stages→modules→chapters; `TrackItem.estMinutes` exists.
- **Gap:** add modules count (derivable now from `view.stages[].modules`), hours (sum `estMinutes`, derivable now), quizzes (**not derivable**: `TrackItem` has no quiz count; lesson quiz count only on `GET /lessons/:slug`) → API `tracks/:track` item field `quizCount` or catalog meta. Format "N modules · N lessons · N problems · N quizzes · N h".
- **Files:** `LearnCourse.tsx`, `courses.ts courseOf`, API track view (`practice` tracks route) + `client.ts:927 TrackItem`.

### #32 List / focus mode modal (M)
- **Exists:** nothing. `brand/ui` `Dialog`/`Drawer` exist (used `LearnApp.tsx:6`, `LearnPlan.tsx:5`). Workspace and lesson already use a focus layout (`FocusBar`, `LearnWorkspace.tsx:373`).
- **Reference (TUF §21):** on opening a sheet: "Choose your learning experience" — Sheet (list) vs Focus (one workspace, next item ready); mini wireframe per option; "Remember my choice"; changeable in preferences.
- **Gap:** modal on first open of a sheet/course (our names: "List" / "Focus mode"; never "Zen"); remember on device (prefs page is TP5 → for now ⋯ menu entry "Reset learning view" or a toggle on the sheet toolbar). Focus mode = open next item (lesson reader / workspace) with prev/next across the sheet (lesson already has prev/next `LearnLesson.tsx:497-510`; **workspace has no prev/next problem** → add to FocusBar right). Admin: default mode per sheet in catalog + on/off.
- **Files:** `LearnSheet.tsx`, `LearnCourse.tsx` Course page, `LearnWorkspace.tsx` (prev/next), new small `learn-mode.ts` (device store), `flag.ts deviceStore`.

### #33 Sheet header ("N online" real + floor)
- **Exists:** `LearnSheet.tsx:199 SheetPage` header: eyebrow, h1 (content lang), sub "{items} items in {modules} modules", Markdown description, Ring; track switcher nav `ls-tracks`; signed-out notice. Crumbs in shell top bar (`LearnApp.tsx:572 Crumbs`).
- **Gap:** "Know more" link (→ #38), "N learning now" (**no presence API**; `focus` sessions `/practice/:site/focus` exist (prep_focus) — could count focus sessions on the sheet's items in last 10 min, or count recent sheet views; hide below floor). Breadcrumb hub → sheet once catalog exists.
- **Files:** `LearnSheet.tsx`, API presence count (catalog route), config floor.

### #34 Progress card + share
- **Exists:** Ring + per-level meters (`LearnSheet.tsx` header + `ls-levels`). API has `GET /practice/:site/achievements/:id/card` (SVG achievement card) and `/problems/:p/share` (code share) — nothing for sheet progress.
- **Gap:** progress card layout (big "done / total", level strip) + Share button: Web Share API / copy link to the sheet with text "I have done N of M in <sheet>" (no image backend needed); optional SVG card endpoint later. Signed-out: no share.
- **Files:** `LearnSheet.tsx`, `learn-sheet.css`.

### #35 Focus mode / planner buttons (S)
- **Gap:** header buttons "Start focus mode" (→ #32 focus) and "Plan with My plan" (→ `onboarding`/`plan`; **hidden when `plan` screen off** via `screenSetting(config,"plan")`). Admin: shown via config (screen state) + per-sheet catalog flag.
- **Files:** `LearnSheet.tsx`, `LearnCourse.tsx`.

### #36 Sheet toolbar (S)
- **Exists:** `LearnSheet.tsx:~331-350` search input, `Seg` All/To do/Done with counts, "All problems" link; sr-only match count; filtering opens all modules.
- **Mock:** `sheet-tools` (search + Filters btn).
- **Reference (TUF §4/§7):** search, filter, sync, shuffle (random), ⋯ menu.
- **Gap:** level filter (easy/medium/hard chips), "Random unsolved" (exists on practice page `LearnProblems.tsx:~262` → reuse), ⋯ menu (expand/collapse all, reset filters). Sync = not needed (server state). Keep filters in URL query for shareability (optional).
- **Files:** `LearnSheet.tsx`, `learn-sheet.css`.

### #37 2-level accordion + resource columns (L)
- **Exists:** 1 level: modules (`ls-mod` button `aria-expanded`, meter, `x / y`) → `ul.ls-items` rows (Standing icon, kind chip, title link, level chip, minutes) `LearnSheet.tsx:~356-398`. `TrackView.modules[].items` (`client.ts:942`) — **flat, 1 level**. Course page has stage → module → chapter (`LearnCourse.tsx:330-410`) built client-side from `launch-course.ts`.
- **Mock:** `practice.tsx:338 SheetBody` `steps-acc` (acc-group/acc-h) + `tbl sheet-tbl` with `lvl-cell`, status `st done/tried`.
- **Reference (TUF §4):** step → sub-step → table: checkbox, title, video, practice, editorial, notes, bookmark (icon or "–"), per-row level tag; each section row thin progress + x/y + chevron.
- **Gap:** catalog sections (0099: sheet → section → sub-section → item) served by API; table on desktop (`<table>` with `scope`, scroll region `tabIndex=0`), **cards ≤860 px** (row label per cell, as DESIGN-SYSTEM §8a rule). Resource columns data: lesson link (exists), problem link (exists), editorial (`problems/<slug>/editorial` route exists; locked state from API), video (needs `videoUrl` on item; only `Lesson.videoUrl` today), notes (has-note flag: `useNotes` list exists `data.tsx:453`), bookmark (lists API `useLists` `:450`; lessons device-only `LearnLesson.tsx:210 savedLessons`). "Done" checkbox: problems are done by judge only; lessons via `POST /lessons/:l/done` — checkbox only for lessons (or "mark done" disallowed for problems; say so).
- **Files:** `LearnSheet.tsx` (major rewrite of module list), `learn-sheet.css`, client `TrackView` (sections), `data.tsx useTrack`, API tracks route, fake-api, `LearnSheet.test.tsx`, e2e `learn-study.spec.ts`, baselines `learn-dsa-sheet-*`, `learn-sheet-390-*`.

### #38 Know more: About / FAQ (S)
- **Exists:** sheet description Markdown in header (`ls-desc`). Nothing else.
- **Reference (TUF §4):** tabs About this sheet / Feature comparison / FAQs at bottom.
- **Gap:** bottom section with tabs About / FAQ (feature comparison skip: no paid tiers, faisla 4). Content from catalog fields `about` (Markdown, EN+HG) + `faq[]` (q/a, EN+HG) — content, so `TextLang` applies. Accordion `<details>` or button + region.
- **Files:** `LearnSheet.tsx`, `LearnCourse.tsx` (course page), catalog API.

### #39 Lesson 3 panes + video (L)
- **Exists:** `LearnLesson.tsx` 2 columns: `.ll-main` (top bar back/where/bookmark `:428-438`, `ReadProgress` `:324`, paper article, quiz, foot, note) + `.ll-rail` (`ll-toc` "Module N" items list `:519-545`, Interview angle, idea problems). Video = **external link** button (`safeVideo` `:122`, `:448-455` "Opens on another site"). Breakpoints `learn-lesson.css:489 (1180), :494 (860), :517, :538`.
- **Mock:** `lesson.tsx:13 LessonBody` + `:235 LessonRail` (chapter list, "Cheat sheet", "3 problems use this idea", interview angle). No video embed in mock.
- **Reference (TUF §5):** left tree (search, sheet name + x/y, sections fold, each lesson "▷ 8 min", current highlighted) | centre video (title + bookmark) + footer | right Editorial/Discussion tabs + TOC dropdown + % read.
- **Gap:** left tree = whole sheet/course (from `useTrack` or catalog) with search + minutes per item + done ticks (rail today shows only current module, no minutes); centre: optional embedded video — **owner decision pending on video host (§6 item 11)**: build a privacy-safe embed slot (youtube-nocookie iframe or `<video>` from our storage) behind an allow-list, falling back to today's external link; right: TOC + % (→ #41). Phone: tree becomes a Drawer ("Contents" button), TOC a top bar (pattern exists in editorial page). Discussion tab is TP2 (#42) → leave slot.
- **Files:** `LearnLesson.tsx`, `learn-lesson.css`, `client.ts Lesson.videoUrl` (exists), CSP for iframe host (`packages/web` headers / `index.html` meta, check `scripts/csp` if any), budget `LearnLesson-*.js` 9 KB gz (will grow; tree+TOC ≈ +2–3 KB).

### #40 Lesson footer: like, bug, prev/next (M, TP1/TP5)
- **Exists:** `ll-foot` `LearnLesson.tsx:482-512`: Ask Sahayak (Soon), Done button (`:577 DoneButton`), Before / Next: <title>.
- **Gap:** like/dislike with counts (**no API, no table**; not in migration reservation list → needs a home: e.g. 0099 catalog `content_reactions` or ride on 0105 with bug reports — planner decide); "Report a problem" button → TP5 (0105) bug reports: in TP1 render button that opens a simple dialog posting to … nothing exists → either defer button to TP5 or stub "Soon". Notes button → `LessonNote` exists below (`:824`). Prev/next ✅.
- **Files:** `LearnLesson.tsx`, API reactions route + store, `client.ts`.

### #41 TOC + percent read (S)
- **Exists:** `ReadProgress` bar `LearnLesson.tsx:324-355` (aria-hidden, no number). **Editorial page already has "On this page" TOC following reading**: `LearnEditorial.tsx:545 useReading(ids)`, `:584 Toc` (+ narrow/phone bar), `:115 scan`, `:137 editorialDoc` (splits Markdown into sections with ids). Brand `Markdown` (`brand/src/markdown.tsx:890`) gives **no ids to headings**.
- **Gap:** lesson TOC from `##` headings + "N% read" text (`aria-live="off"`, updates on scroll, rounds to 5 %). Reuse editorial `useReading`/`Toc` by moving them to a shared small module (mind chunking: `LearnSql.tsx:26-28` warns a new shared importer re-cuts chunks; check `npm run budget`). Alternative: query rendered `h2` nodes in `.ll-body` and assign ids at runtime (no brand change).
- **Files:** `LearnLesson.tsx`, `LearnEditorial.tsx` (extract), new `toc.tsx`, `learn-lesson.css`, e2e `learn-study.spec.ts`.

### #43 Problem tabs + peer solutions (M)
- **Exists:** tabs Problem / Editorial / Submissions (count) / My note, keyboard arrows: `LearnWorkspace.tsx:544-548` (tabs array), `:557-583` tablist. Editorial short form + page (`LearnEditorial.tsx:731 EditorialBrief`, `EDITORIAL_ROUTE`).
- **Gap:** "Solutions" (peer) tab: **no API** for others' accepted code. Existing `POST /problems/:p/share` + `GET /shares` are a learner's own share links. Need opt-in publish of an accepted submission ("Share my solution with learners"), list endpoint (accepted only, after the viewer solved it or editorial unlocked, never during a contest — mirror `editorialLocked`/`contest` rules), moderation hook (Moderator role is TP2) → owner/planner may defer to TP2 with discussion. Privacy: show display name only, opt-in.
- **Files:** `LearnWorkspace.tsx` (tabs), API (submissions/share store), `client.ts`, fake-api, `LearnWorkspace.test.tsx`.

### #44 Chips: hints, companies (S)
- **Exists:** Hints section in statement `LearnWorkspace.tsx:730 Hints` (rung 1 free, rest via tutor; AI soon rules). Tags as badges `:613-617`. **Companies not on `Problem` detail** (`client.ts:58`; only on `ProblemSummary.companies` `:47`).
- **Reference (TUF §8):** under title: POTD tag, difficulty, "Hints" chip (jumps/opens), "Companies" chip (popover list).
- **Gap:** chip row: level, POTD tag (if today's POTD — `useHome().potd.slug`), "Hints (n)" chip scrolls/focuses Hints, "Companies" disclosure (verified companies with source, from API: add `companies` to problem detail, respecting the same Plus visibility rule as list). Admin: companies via content format (`CONTENT-FORMAT.md:85` `companies` verified+source) → already in bank.
- **Files:** `LearnWorkspace.tsx` Statement `:597`, API problem detail (`practice-routes.ts`), `client.ts Problem`, `learn-workspace.css`.

### #45 "Now your turn" MCQ (M)
- **Exists:** nothing on problems. Lesson `QuickCheck` (`LearnLesson.tsx:641`) and `choice.tsx` (radio cards) are the pattern to reuse.
- **Reference (TUF §8):** before code: predict output for a given input, 4 options, check.
- **Gap:** problem extra `predict` (stem/input, options, answer, explanation; EN+HG) from content item (CONTENT-FORMAT has no such field: `dsa-problem` row `:200` lacks it → format + gate change in L4) served in problem detail; UI block in Statement before Hints; checked client-side or via API (answer must not leak before check → API check endpoint, like lesson quiz `POST /lessons/:l/quiz`). Not in contests.
- **Files:** `LearnWorkspace.tsx`, `choice.tsx`, API problem route + check route, content format/gates (other mapper).

### #47 Doubts, follow-ups, facts, similar (M)
- **Exists:** nothing in workspace. Content format already has `glossary[]`, `approaches[]`, editorial "interview follow-ups" (`CONTENT-FORMAT.md:441`, inside editorial text), `revision_card`. Mock problem shows glossary ("4 words explained").
- **Reference (TUF §8):** accordions: Frequently occurring doubts, Interview follow-up questions, Fun facts, Similar problems (tag chips).
- **Gap:** statement-bottom accordions (`<details>`/disclosure, `data-content`, EN+HG) for `doubts[]`, `follow_ups[]`, `facts[]`; "Similar problems" = authored slugs, else computed from shared patterns/tags via `useProblems()` (client-side, 0 backend) → links. Hide each section when empty (no empty headings). Follow-ups visible only after solve? (owner rule; default: always, they are questions).
- **Files:** `LearnWorkspace.tsx`, problem API extras, content format.

### #48 Like, bug, timer (S, TP1/TP5)
- **Exists:** note tab ✅ (`ProblemNote` `:926`). No like/bug/timer. `.lw-time` is run time, not a timer. Focus API exists (`client.ts startFocus/stopFocus/focusWeek`, `/practice/:site/focus`).
- **Mock:** "Task 2 of 5" + timer in FocusBar, "Report a mistake", Previous/Next problem.
- **Gap:** footer/FocusBar: like/dislike (same store as #40), "Report a mistake" (TP5 → stub or defer), stopwatch (start on first edit, pause, persists per problem on device; optional `startFocus` when a plan task) in `FocusBar right`. Prev/next problem in sheet order.
- **Files:** `LearnWorkspace.tsx` (`bar()` `:373`), `learn-workspace.css`.

### #49 Editor: tabs, format, fullscreen, guide, sample/hidden (M)
- **Exists:** CodePane `LearnWorkspace.tsx:1022`: file name, TL chip (`tl`, P35u), language select, reset (`:~1130`), CodeMirror `CodeEditor` (`web/src/components/CodeEditor.tsx:112`: value/language/label/dark/fontSize/completion/run+submit shortcuts; **no format API**), console tabs Testcase / Result (`:1140`), custom input, verdict with first failing visible test (hidden test = verdict only).
- **Mock:** "Full screen", "Editor settings", "Reset code", "Hide code/problem", "Tests", "Smallest test you fail".
- **Reference (TUF §8/§14):** code tabs (Tab-1 +), language, Run, Submit, Guide Me (AI), test panel Sample/Hidden, footer reset/copy/format/save/fullscreen.
- **Gap:** (a) multiple code tabs per problem (drafts on device: `loadDraft/saveDraft` `:304-311` single key → key per tab; submit sends active tab); (b) copy; (c) fullscreen (Fullscreen API on the code pane, Esc out, focus kept); (d) format: **no in-browser formatter for C++/Java/Python** — either "re-indent" via CodeMirror `indentRange` (cheap) or drop with reason; (e) editor settings popover (font size, tab size; device-stored; theme follows app); (f) Guide Me = Sahayak → "Soon" (faisla 4) with `SoonTag`; (g) Tests panel: list Sample (examples, pass/fail after run) and Hidden (count + pass/fail summary after submit, never input). Keep `CodeEditor` chunk ≤ 240 KB gz budget.
- **Files:** `LearnWorkspace.tsx`, `components/CodeEditor.tsx` (expose `view`/indent command, fontSize prop exists), `learn-workspace.css`, `LearnWorkspace.test.tsx`, e2e `learn-workspace.spec.ts`, baselines `learn-workspace-*`, `learn-workspace-wa-*`.

### #50 SQL variant (✅ learner)
- **Exists:** `LearnSql.tsx` (schema tables, rows, compare) in same workspace. Nothing to build learner-side; any #49 editor work must keep SQL ("Reset query", schema in statement). Admin 🟡 (console mapper).

### #51 Practice: 3 views (M)
- **Exists:** `LearnProblems.tsx:158 Problems`: header (random unsolved `:~262`, POTD link), sheets list, filters (search, level `Seg`, status, topic chips with counts, pattern select, company select), table (status, title + companies line, level, acceptance, solved by), 50/page "show more" (`PAGE` `:100`). Data `useProblems()` = all at once (`ProblemSummary` with `patterns`, `companies`, `solvedBy`, `acceptance`).
- **Mock:** `practice.tsx:57 PracticeBody` (hub: sheets, POTD, random, "By pattern", retry misses, last 30 days).
- **Reference (TUF §7):** view switch Company asked / Pattern based / Asked frequency; progress card with 3 levels; table with POTD tag, companies "+N more", topics "+N more", resources, bookmark; "10 per page" pagination.
- **Gap:** `Seg` view switch: **All** (today) / **By company** (group by company, counts) / **By pattern** (group by `patterns`) / **Most asked** (sort by company report count — `ProblemSummary` has no frequency number; `CompanyPage.problems[].times` exists per company only → API `asked` count on summary). Progress card (#27 donut). "+N more" truncation for companies/topics columns, bookmark column (`useLists`). URL params for view/filters. Phone: table → cards (existing `learn-problems.css:251` 860 rule — check it already stacks).
- **Files:** `LearnProblems.tsx`, `learn-problems.css`, API problems summary (`asked`), `LearnProblems.test.tsx`, e2e `learn-practice.spec.ts`, baselines `learn-problems-*`.

### #52 Top companies panel (S; admin ✅)
- **Exists:** `useCompanies()` `data.tsx:444` → `GET /practice/:site/companies` (OPEN; `prep-community-routes.ts:218`), `CompanyCard {slug,name,problems,experiences,logo}` `client.ts:1348`. Company `select` filter in practice. No panel.
- **Reference (TUF §7):** right panel "Top companies (N)": search, Global / Indian toggle, chips with counts, pagination.
- **Gap:** side panel (rail on ≥1180 px, collapsible section on phone) with search + chips (count) that set the company filter. **Global/Indian toggle needs data:** `prep_companies` (0021) has no region column → add `region` (0099 or catalog) + console field; else drop toggle. Logo via `/companies/:c/logo`.
- **Files:** `LearnProblems.tsx` (panel), `learn-problems.css`, API `companyCard` (+region), store migration.

### #53 SQL list (✅ learner)
- `LearnProblems sql` (`LearnApp.tsx:64`). Inherits #51 changes; keep `sql` mode without sheets/POTD.

## 2. Cross-cutting rules for builders

- **5 states (DESIGN-SYSTEM §9):** first time (3-step card: kit `FirstTime` `brand/kit.tsx:861`), empty (kit `Empty` + one next step), loading (page-shaped `Skeleton` + text; pattern `data.tsx` `Loading`), error (`Failed` → kit `ErrorState`, "nothing of yours lost", retry), offline (`Offline`/`OfflineBanner`; reading continues, submit waits: `waitingForNetwork`). Every new screen/section (hub, popular topics, donut, companies panel, peer solutions, extras) needs all five + signed-out variant. Focus screens keep top bar in every state.
- **Phone ≤ 860 px** = `PHONE_QUERY` (`brand/kit.tsx:126`): tables → labelled cards, panes → tabs (`Panes` already), rails stack below, tab rows scroll; check 390 and 320 px; axe WCAG 2.2 AA 0 serious/critical in both themes (e2e `accessibility.spec.ts`).
- **Admin control:** every new section's visibility via `learn_settings` screens (on/soon/off) or catalog item `state`; counts via `socialProofFloor`; no hard-coded catalog after L1 (`courses.ts` / `launch-course.ts` replaced; `launch.ts COURSE_IDS` must follow).
- **English UI strings only** (no new Tri), content fields EN + Hinglish with `data-content` + `lang` on wrappers, `TextLangSwitch` where content is shown. No TUF names (feature-names test): use "Focus mode", "List", "My plan", "Notes", "Report a mistake", "Easy/Medium/Hard".
- **Contest freeze:** do not touch `web/src/contest/*` (LearnApp lazily imports `ContestList` `:51` — leave).

## 3. Bundle budgets (bundle-budget.json, origin/main, gz KB) likely to move

| Entry | Cap | Pressure from |
|---|---|---|
| `LearnApp-*.js` | 11.5 | top-bar streak, search groups, rail for launch Aaj (keep heavy parts lazy) |
| `LearnApp-*.css` | 9 | search groups, streak chip |
| `data-*.js` | 18 | new hooks (catalog, search, reactions) |
| `LearnCourse-*.js` / `.css` | 11 / 3 | LaunchToday rail, POTD card, pins, promo, popular topics, card meta, focus-mode modal |
| `LearnSheet-*.js` / `.css` | 5 / 2 | **2-level table + cards, toolbar, About/FAQ, share — will exceed 5**; raise in same PR with reason |
| `LearnLesson-*.js` / `.css` | 9 / 2 | tree pane, TOC, video embed, reactions |
| `LearnWorkspace-*.js` / `.css` | 15 / 3 | chips, predict MCQ, extras, tabs, fullscreen, tests panel, timer, peer tab — **likely > 15** |
| `LearnProblems-*.js` / `.css` | 5 / 2 | views, companies panel, donut |
| `LearnPotd-*.js` | 5 | countdown |
| `LearnEditorial-*.js` | 7 | if TOC is extracted (may shrink) |
| `CodeEditor-*.js` | 240 | only if indent/format command imports extra CM packages |
| `index-*.js` | 153 | must not grow (Learn is lazy) |
| new `LearnHub-*.js/.css` | — | add entries |
| S0 Tri codemod | — | every Learn chunk **shrinks** (HG/HI strings gone): good headroom, do it first |

## 4. Visual baselines and e2e that will change (packages/e2e)

- `visual/learn.visual.ts` (79 tests) baselines in `visual/__screenshots__`: `learn-launch-aaj-1440-{dark,light}` (rail/POTD/pins/promo/topics), `learn-launch-courses-{1440,390}` (card meta, headline counts), `learn-launch-course-*` + `-cpp-1440-dark`, `learn-roadmap-{1440,390}-{dark,light}` + `learn-roadmap-1100-dark` (placeholder → hub), `learn-dsa-sheet-{1440,390}`, `learn-sheet-390-*`, `learn-lesson-{1440,390}`, `learn-workspace-{1440,390}`, `learn-workspace-wa-1440-*`, `learn-workspace-editorial-1440-dark`, `learn-sql-workspace-*`, `learn-sql-wa-*`, `learn-problems-{1440,390}`, `learn-sql-{1440,390}`, `learn-potd-{1440,390}`, `learn-aaj-*` (full app: streak in top bar), `learn-menu-*` (top bar), every shot's top bar if streak chip added. S0 codemod: none (UI was already EN).
- Functional specs: `learn-launch.spec.ts` (4), `learn-practice.spec.ts` (2), `learn-study.spec.ts` (2), `learn-workspace.spec.ts` (3), `learn-sql.spec.ts`, `learn-shell.spec.ts`, `keyboard.spec.ts` (Ctrl+K), `accessibility.spec.ts`, `learn-bilingual.spec.ts` (content HG; keep).
- PR label `visual-update`; baselines regenerated by CI run, Claude reviews and commits (faisla 9).

## 5. Suggested lane split for learner work (matches LEARN-HANDOFF §5 L2–L5)

- **S0:** merge origin/main; Tri→string codemod (learn + `screens.ts` + `findScreens`); catalog contract types in `core` (hub/roadmap/step/card, sheet section/sub-section/item, about/faq, counts with floor), client types + fake-api fixtures so L2–L5 build against fakes in parallel.
- **L2 (hub/course/sheet):** #28, #29, #30, #31, #32, #33, #34, #35, #36, #37, #38 → `LearnHub.tsx` (new), `LearnCourse.tsx`, `LearnSheet.tsx`, `courses.ts`.
- **L3 (lesson):** #39, #40 (like + layout; bug → TP5 stub), #41 → `LearnLesson.tsx`, TOC extract from `LearnEditorial.tsx`.
- **L4 (problem):** #43, #44, #45, #47, #48, #49 (+ #50 regression) → `LearnWorkspace.tsx`, `CodeEditor.tsx`, `choice.tsx`.
- **L5 (dashboard/practice/search):** #3, #7, #20, #22, #23, #25, #27, #51, #52, #53 → `LearnApp.tsx`, `Aaj.tsx`, `LearnCourse.tsx` (LaunchToday), `LearnPotd.tsx`, `LearnProblems.tsx`, search API.
- Shared-file conflict hot spots: `LearnCourse.tsx` (L2 course pages vs L5 LaunchToday — consider moving `LaunchToday` to its own file in S0), `text.ts`, `data.tsx`, `client.ts`, `fake-api.tsx`, `bundle-budget.json`, `LearnApp.tsx` (L2 LAZY/routes vs L5 TopBar/search).

## 6. Open points needing owner/planner decision (learner side)

1. Video hosting/embed allow-list (#39; plan §6 item 11).
2. Where likes/reactions are stored (#40/#48): no migration reserved.
3. Peer solutions opt-in + moderation timing (#43) — TP1 or with TP2 discussion.
4. Presence "N learning now" source (#33) — no API; floor 50 default.
5. Company region for Global/Indian toggle (#52) — new column.
6. Level names: keep Easy/Medium/Hard (recommended) or admin-set labels.
7. Bug report buttons (#40/#48) in TP1 as "Soon" or wait for TP5 (0105).
8. Pins storage: device now vs server (0104 is TP5).
