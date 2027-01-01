# TUF-parity launch plan: Learn v2, har cheez admin se

Branch `claude/learn-v2` (= `main`, #150 ke baad). Ye file `docs/learn/launch/TUF-PARITY-PLAN.md` me save karne ke liye taiyaar hai. Source: `docs/learn/TUF-STUDY-DEC.md` §1–30 ke features (ab 91 rows, kyunki #76 do rows me toota), aur 5 surveys. Repo me ye baatein jaanchi gayi aur sahi niklin:
- `LAUNCH_MODE = true` (`web/src/learn/launch.ts:25`)
- `TUTOR_COMING_SOON = true` (`api/src/sahayak.ts:35`)
- `FREEZES_PER_MONTH = 2` (`api/src/prep.ts:78`)
- aakhri migration `0096_content_upload_files.sql` hai
- console me glow aur blur: `styles.css:31,201,326-327,375,4085`
- staff roles me sirf `content_editor` aur `content_reviewer` Learn ke hain (`api/src/schemas.ts:707`)
- console budget: `index-*.css` 20 KB gz, `index-*.js` 187 (9 Dec ko 186.9) (`bundle-budget.json`)
- tracker 128/20/14/1

**Niyam (sab phases par):**
- TUF ka naam, logo, copy, rang ya content kahin nahi aayega. Hum sirf pattern seekhte hain, design hamara apna hoga (`docs/learn/DESIGN-SYSTEM.md`).
- **TUF ke feature naam bhi nahi:** UI strings, i18n (`Tri` arrays) aur admin labels me NoteSpace, CodeSpace, Buganizer, shields, Planly, Prephub, Zen jaise naam nahi aayenge. Hamare naam: **Notes**, **Saved code**, **My reports**, **lighter/freeze** (`LighterDialog`, `LearnPlan.tsx:1225`).
- **Teen bhasha:** learner text EN/HG/HI hai (har `learn/*.tsx` me `Tri`). Har naye CMS me har bhasha ka field hoga aur "missing language" flag bhi: announcements, catalog, problem extras, help, landing, badges. Ye P29a (language editor) ke pattern par banega.
- **Phone + 5 states:** har naye screen me phone layout hoga (tabs, ≤860 px par cards) aur DESIGN-SYSTEM ki 5 states. Ye har size me shaamil hai.
- **Social proof asli:** "N online now" (#33), "plans created" (#23) aur headline counts (#30) sirf asli honge, aur admin ke set kiye floor se neeche chhupe rahenge (DESIGN-SYSTEM §9).
- **Contest freeze:** jab tak pehla test contest (CONTEST.md §9.5) pass nahi hota, `packages/web/src/contest/*` aur console ki `Contest*` files ko koi lane nahi chhuyegi.

## 0. Build se pehle (CLAUDE.md ke hisaab se)

1. **PREP-TRACKER "Faisle":** owner ki TUF-parity "haan" likhni hai (TUF-STUDY §10/18/26/30 me har cheez "sirf owner ki haan par" hai). Launch screens ka badlav bhi yahin likhna hai: F3 aur 30 Nov ka faisla "sirf Aaj + Course" (row 105).
2. **"Plan: aage kya banega"** me TP0 aur contest readiness ki entry.
3. **Migration reservation ek jagah:** `docs/HANDOFF.md` aur `docs/HIRE-HANDOFF.md` dono me ek hi line likhni hai: **Learn 0097–0109, Hire 0110 se.** Abhi LEARN-HANDOFF §5 (15 Dec ~11:40) me Hire ke liye "0097 se" likha hai, wo badlega.
4. **LEARN-HANDOFF §3** me naya task T17 "TUF-parity (TP0–TP8)". Har TP ko §4 ke LV-* slices se joda gaya hai (§4 dekho).

## 1. Ek nazar me

| | ✅ bana | 🟡 aadha | ⬜ baaki | — zaroorat nahi |
|---|---|---|---|---|
| Learner side (Learn v2 UI), 91 features | 5 | 42 | 44 | 0 |
| Admin control (console), 91 features | 7 | 22 | 53 | 9 |

- **Dono taraf poori sirf 3 rows hain: #24, #64, #73.** #50 aur #53 learner side ✅ hain par admin side 🟡; #31 aur #49 learner side bhi 🟡 hain.
- **Backend zyada bana hai, UI kam.** Streak, badges, leaderboard, profile, companies aur stories ka API aur purana UI (`web/src/practice/*`) hai, par Learn v2 me nahi.
- **Admin se badla nahi ja sakta**, kyunki code me hard-code hai: launch screens, courses (`courses.ts`, `launch-course.ts`), AI switch, freeze aur coin rules, aur 13 badge thresholds (`prep-community.ts:732-744`).
- **Do contest systems hain:** practice contests (`Practice.tsx:726`) aur proctored contests (`Contests.tsx`). Practice contests ki lazy Elo rating pehle se bani hai (`prep-community.ts:35-111`, `titleOf`, `/rating`). Badges `first_contest`, `podium`, `rating_1600` (`:741-743`) aur `CONTEST_RANK_COINS` isi par chalte hain.

## 2. Feature matrix

Kaam ka size: S ≈ ½ din, M ≈ 1–2 din, L ≈ 3+ din (agent time). Size me phone layout + 5 states shaamil hain. "Phase" §4 ke TP0–TP8 hain.

| # | Feature | Learner | Admin | Kaam | Phase |
|---|---|---|---|---|---|
| 1 | Sidebar groups, on/off, Soon | 🟡 `screens.ts` | ⬜ | S | TP0 |
| 2 | Sidebar user card + plan | 🟡 | 🟡 PlusAdmin | S | TP0 |
| 3 | Global search + streak flame | 🟡 sirf Ctrl+K screens | ⬜ | M | TP1/TP2 |
| 4 | Announcement banner (3 bhasha) | ⬜ | ⬜ | S | TP0 (is hafte) |
| 5 | "New feature" modal | ⬜ | ⬜ | M | TP2 |
| 6 | Daily planner card (TUF ise 18 Dec ko hata raha hai; pehle dobara socho) | 🟡 | ⬜ flag | S | TP3 me #16–#18 ke saath |
| 7 | POTD card + countdown | 🟡 `LearnPotd.tsx` | ✅ (schedule bharna baaki) | S | TP1 |
| 8 | Signed-out shell | 🟡 | ⬜ | S | TP0 |
| 9 | Plan landing demo | ⬜ | ⬜ | M | TP3 |
| 10 | Wizard "About you" | 🟡 `LearnPlan.tsx` (hidden) | ⬜ | M | TP3 |
| 11 | Har step ka draft | ⬜ | — | S | TP3 |
| 12 | Subject × level matrix | ⬜ | ⬜ | L | TP3 |
| 13 | Review tree + ghante | ⬜ | 🟡 lesson minutes | M | TP3 |
| 14 | AI chat plan edit | ⬜ | ⬜ | M | Baad me (faisla 4) |
| 15 | Generating + "roadmap ready" | ⬜ | ⬜ | S | TP3 |
| 16 | Sprint → din → task | 🟡 `prep-plan.ts` | ⬜ | M | TP3 |
| 17 | Chhoota din: adjust/break | 🟡 | ⬜ | M | TP3 |
| 18 | Plan dashboard | 🟡 | ⬜ | M | TP3 |
| 19 | Workspace task bar + timer | ⬜ (`prep_focus` hai) | — | M | TP3 |
| 20 | Greeting | 🟡 | — | S | TP1 |
| 21 | Saal ka recap | ⬜ | ⬜ | L | Baad me |
| 22 | Pin subjects | 🟡 (follow course) | ⬜ | S | TP1 |
| 23 | Promo cards ("plans created" asli + floor) | ⬜ | ⬜ | S | TP1 |
| 24 | "Continue" card | ✅ LaunchToday | — | — | — |
| 25 | Popular topics | ⬜ | ⬜ | S | TP1 |
| 26 | Experiences card | ⬜ | ✅ | S | TP4 |
| 27 | Level-wise donut (apne level naam) | 🟡 easy/med/hard | ⬜ | M | TP1 |
| 28 | Hub tabs | ⬜ | ⬜ | M | TP1 |
| 29 | Roadmap timeline + cards | ⬜ stub | ⬜ | L | TP1 |
| 30 | Headline + counts (asli + floor) | ⬜ | ⬜ | S | TP1 |
| 31 | Course card meta | 🟡 sirf lessons · problems (`LearnCourse.tsx:130`); modules, quizzes, ghante nahi | 🟡 hard-coded | S | TP1 |
| 32 | List / focus mode modal | ⬜ | ⬜ | M | TP1 |
| 33 | Sheet header ("N online" asli + floor) | 🟡 | 🟡 Tracks | S | TP1 |
| 34 | Progress card + share | 🟡 | — | S | TP1 |
| 35 | Focus mode / planner buttons | ⬜ | ⬜ | S | TP1 |
| 36 | Sheet toolbar | 🟡 | — | S | TP1 |
| 37 | 2-level accordion + resource columns | 🟡 1 level | 🟡 1 level | L | TP1 |
| 38 | Know more: About/FAQ | ⬜ | ⬜ | S | TP1 |
| 39 | Lesson 3 panes + video | 🟡 `LearnLesson.tsx` | 🟡 Markdown + URL | L | TP1 |
| 40 | Lesson footer: like, bug, prev/next | 🟡 | ⬜ | M | TP1/TP5 |
| 41 | TOC + percent padha | 🟡 | — | S | TP1 |
| 42 | Discussion | ⬜ v2 (API hai) | 🟡 hide/reply | M | TP2 |
| 43 | Problem tabs + peer solutions | 🟡 | 🟡 bank copy | M | TP1 |
| 44 | Chips: hints, companies | 🟡 | 🟡 ek hint | S | TP1 |
| 45 | "Now your turn" MCQ | ⬜ | ⬜ | M | TP1 |
| 46 | AI se problem samjhao | 🟡 Soon | ⬜ | S | Baad me (faisla 4) |
| 47 | Doubts, follow-ups, facts, similar | ⬜ | ⬜ | M | TP1 |
| 48 | Like, bug, timer | 🟡 note | ⬜ | S | TP1/TP5 |
| 49 | Editor: tabs, format, fullscreen, guide button, sample/hidden panel | 🟡 Run/Submit hai; baaki `LearnWorkspace.tsx` me nahi | 🟡 `CodeFields.tsx` | M | TP1 |
| 50 | SQL variant | ✅ | 🟡 bundle only | M | TP1 |
| 51 | Practice: 3 views | 🟡 filters | 🟡 patterns code me | M | TP1 |
| 52 | Top companies panel | ⬜ | ✅ | S | TP1 |
| 53 | SQL list | ✅ | 🟡 | S | TP1 |
| 54 | 30/60/90 din | 🟡 API 30/60/180 | 🟡 | S | TP4 |
| 55 | Aptitude sections/topics (`aptitude-starter` abhi `PENDING_PACKS`, F6) | 🟡 | 🟡 bundle | M | TP7 |
| 56 | Theory + math | ⬜ | ⬜ | M | TP7 |
| 57 | Cheat sheet | ⬜ | ⬜ | M | TP7 |
| 58 | 4 sets + 2 mocks (timed) | ⬜ | ⬜ | L | TP7 |
| 59 | Instructions card | ⬜ | ⬜ | S | TP7 |
| 60 | Core CS courses | ⬜ | ⬜ | L | TP7 |
| 61 | Module/topic quiz | 🟡 lesson quiz | 🟡 | M | TP7 |
| 62 | Bug triage queue | ⬜ | ⬜ | M | TP5 |
| 63 | Standalone IDE | ⬜ (`CodeRun` hai) | ⬜ | M | TP7 |
| 64 | Notes | ✅ hidden | — | S | Unhide sirf owner ki haan par |
| 65 | Lists + smart list | 🟡 | ⬜ | M | TP4 |
| 66 | Saved code (folders) | ⬜ | ⬜ | M | TP7 |
| 67 | My reports + outage card | ⬜ | ⬜ | M | TP5 |
| 68 | My posts | ⬜ | 🟡 | M | TP4 |
| 69 | Streak + lighter/freeze | 🟡 freeze 2/mahina | ⬜ | M | TP2 |
| 70 | Badges, 4 groups | 🟡 13 computed, purana UI | ⬜ | M | TP2 |
| 71 | Rewards path (apne milestones aur saaman) | ⬜ | 🟡 CoinStore | M | TP2 |
| 72 | Leaderboard (public: DPDP review ke baad) | 🟡 API | ⬜ | M | TP2 |
| 73 | Contests (proctored) | ✅ | ✅ | M baaki | TP6 (pehla test contest is hafte) |
| 74 | Heatmap me contests | ⬜ | — | S | TP4 |
| 75 | Public profile (DPDP review ke baad) | 🟡 API, v2 stub | ⬜ | M | TP4 |
| 76 | Heatmap (hamari activity) | 🟡 `progress.days` | ⬜ | M | TP4 |
| 77 | Profile sections | 🟡 | ⬜ | M | TP4 |
| 78 | Account overview | ⬜ v2 | 🟡 Billing/Sales | M | TP5 |
| 79 | AI credits | 🟡 hidden | 🟡 | S | Baad me (faisla 4) |
| 80 | Preferences | ⬜ (sirf theme) | ⬜ | M | TP5 |
| 81 | Login history + device rule (coordinates kabhi nahi) | ⬜ | ⬜ | M | TP5 |
| 82 | Connected apps | ⬜ | ⬜ | M | Baad me |
| 83 | Help centre | ⬜ | ⬜ | M | TP5 |
| 84 | Pricing page | 🟡 purana, off | ✅ PlusAdmin | M | TP8 |
| 85 | Referral | ⬜ | 🟡 coupon `?ref` | M | TP8 |
| 86 | Hall of Fame | 🟡 purana | ✅ Stories | S | TP8 |
| 87 | Landing page (prerender/SSR, SEO) | ⬜ | ⬜ | L | TP8 |
| 88 | Blogs (prerender/SSR, SEO) | ⬜ | ⬜ | L | TP8 |
| 89 | Experiences page | 🟡 purana | ✅ | S | TP4 |
| 90 | Roles, 2-step, flags, audit | 🟡 | 🟡 | L | TP0 + har phase (roles §4) |
| 91 | Bahar ki coding sites sync (heatmap + "coding profiles"). F4: Codeforces aur GitHub ke API hain; LeetCode aur CodeChef ka official API nahi, wahan sirf link + self-report | ⬜ | ⬜ | L | Baad me (#82 ke saath) |

## 3. Design + unslop track

**Niyam:** `DESIGN-SYSTEM.md` hi sach hai. Token source `mock-v3/app/src/styles/tokens.css` hai (DESIGN-SYSTEM:24). TUF ki koi cheez copy nahi hogi, na brand na copy; screenshots sirf pattern samajhne ke liye hain. Jo badlav mock ke against jaata hai, wo pehle DESIGN-SYSTEM.md + mock me hoga (owner ki haan), phir code me.

**Dhyan do:** LEARN-HANDOFF §4 ka LV-F1 "Design tokens v2 (glow, glass, motion)" kehta hai, jo unslop ke ulat hai. Iska wording owner ke faisle (§6) ke saath badlega.

**Step 1, tokens:**
- **Radius:** brand ke `--radius-*` ko mock scale par alias karo (`--r-xs 6 / --r-sm 8 / --r 12 / --r-lg 14 / --r-xl 18`, mock `tokens.css:90-94`). `--r-*` delete nahi hoga; panels 14–18 hi rahenge (DESIGN-SYSTEM:105). Sirf `.ln-card` `--r` (12) par jayega.
- `--ease` ko mock ki value se match karo (`brand/src/tokens.css:238`).
- `--chrome-glow`, `--chrome-warm-glow` aur `--shadow-accent` ko `none` karo. **Ye Learn-only nahi hai:** ye institution exam app (`web/src/styles.css` 1919, 2082, 2144, 2824, 3564) aur Hire me bhi lagte hain. Isliye isi PR me exam aur console ki e2e-ops baselines bhi aayengi, aur candidate exam UI par no-regression check bhi.
- `radial-gradient` aur `backdrop-filter` do hisso me:
  - (a) jo mock se copy nahi hain, wo turant hatenge: console `styles.css:31,201,326,375,4085`; web exam `:30,1918,2384,2693,3563,3884`; 2-stop progress gradients; gold `.avatar`. `kit.css:641,653`, `.lc-next` aur `.ls-next` ka source pehle jaancho.
  - (b) jo mock se aaye hain, wo pehle DESIGN-SYSTEM/mock edit ke baad: Learn top bar `learn.css:460` (mock `shell.css:272` ki copy), mock `ai.css:829/880`, `landing.css`.
- Letter-spacing ke liye sirf `--tracking-overline`.
- Paper grid, ruled lines, cover motifs aur `--sheen` rahenge, kyunki unka matlab hai.

**Step 2, ek kit:**
- `.ln-btn` ko `brand/kit.css` me le jao. Console ke base `button` ki naap bhi wahi ho.
- Ek card class aur ek eyebrow class.
- `contest/contest.css` me `.ct-btn` ka alias aur `ContestKit.tsx:224` ka `Gate`/`NEEDS`/`TWO_STEP` **pehle test contest ke pass hone ke baad** hi badlenge. Tab tak `admin-kit.tsx` me sirf `content-kit.tsx:33` wala hissa jayega.
- Console me `kit.css` (18 KB raw) ek **lazy chunk** me load hoga, ya isi PR me `bundle-budget.json` ka badlav khul kar likha jayega. Console `index-*.css` cap 20 KB gz hai, aur `index-*.js` 186.9/187 par hai. `learn.css` (31 KB) console index me nahi aayega.

**Step 3, screens:**
- Console shell mock ke `admin.css` jaisa ho: `--panel` sidebar, active item `--pen-soft`. Nav ADMIN-PANEL §2 wala hi rahega (mock v4.2 ke 27 admin screens).
- Sign-in, welcome aur exam bar flat ho (exam baselines ke saath).
- Contest pages Learn shell ke andar TP6 me aayenge (freeze ke baad).
- Learn CSS ke raw px ko `--space-*` par le jao.
- 12 stub screens ka "Step 2 connects this to real data." text hatao: ya screen chhupao, ya asli empty state do.

**Guardrail:**
- `tokens.test.ts` me ye sab fail ho: allowlist ke bahar `radial-gradient`, `backdrop-filter`, raw `letter-spacing`, aur hard-coded radius px. Allowlist me `--sheen`, motif dots (`learn-course.css:174`), paper grid/ruled lines, aur mock-approved jagah rahengi.
- Ek i18n test: `Tri` strings aur console labels me TUF ke feature naam fail hon.
- Visual baselines 1440/390 par, light aur dark dono me: Learn + exam + console.

**Owner ka faisla chahiye:** violet `--ai` aur Sparkles icon (DESIGN-SYSTEM §3/§9 inhe allow karte hain); Learn top bar ka blur (mock edit).

## 4. Phases (launch kram)

**Kaam ka tareeka:**
- Har lane apne worktree me chalegi, ek saath zyada se zyada 2 agents.
- Har lane: build, fir 2 reviews, fir fix.
- Har PR se pehle `npm run check`, `build:clients`, `budget`, aur `openapi`.
- Tracker me pehle "Plan" entry, PR ke saath status update, PR ke baad "Build log".
- **Merge:** owner ka faisla 9: PR ka CI hara hone par Claude khud `main` me merge karta (owner ko batata). Visual baselines Claude dekh kar commit karta; jo screen owner dekhna chahe uska link deta.

**Phase naam:** TP0–TP8. Ye purane IDs se alag hain: P00–P38 slices (tracker 142a–i, NEXT-UI) aur CODE-READINESS ke P0–P5 se nahi takrate.

**Admin roles (ADMIN-PANEL §1 ke 8 me se), jab pehli baar zaroorat ho tab:**
- **Finance:** TP2, reward fulfilment queue
- **Moderator:** TP2, discussion moderation
- **Support:** TP5, triage aur support

Ye sab `schemas.ts:707` `staffRole` me aayenge, permission tests ke saath.

**Migration numbers reserve (Learn 0097–0109; Hire 0110 se):**

| No. | Kis liye |
|---|---|
| 0097 | learn_settings |
| 0098 | announcements/modals (3 bhasha) |
| 0099 | catalog (hub/roadmap/course/sheet sections) |
| 0100 | problem extras: sirf agar P29 ka content item format inhe na le sake (pehle CONTENT-FORMAT me try) |
| 0101 | streak/badge/reward rules |
| 0102 | leaderboards |
| 0103 | plan templates |
| 0104 | learner sessions + prefs |
| 0105 | bug reports + help CMS |
| 0106 | contest rating (practice Elo ka port + history) |
| 0107 | aptitude sets/mocks |
| 0108 | landing/blog CMS |
| 0109 | smart lists / saved code |

**CR: Contest readiness (pehli priority, din 1 se, sabke saath-saath)**
- Owner ne kaha "contest ready karke ruko" (LEARN-HANDOFF §5, 15 Dec 13:10). Task #3 = pehla test contest (CONTEST.md §9.5).
- Runbook `wf_b966593a-ad3`:
  1. 1–2 private problems (reference solution, cpp + python)
  2. console Contests wizard
  3. run A unrated Strict (≥30 min)
  4. reviewers=1
  5. run B rated
- §9.5 ke Playwright (fake camera) checks agent karega; asli camera, phone aur email wale checks insaan karega.
- Owner ke kaam: O33 2FA, Console → Privacy notice, `integrity_min_reviewers=1` (2FA ke baad), VM `TRUST_PROXY_HOPS=2` + `EXPORT_PART_MB=45` (ya Supabase upload limit), SMTP.
- **Freeze:** `packages/web/src/contest/*` + console `Contest*` files test pass hone tak band.

**TP0: UI foundation + unslop + dono taraf ek shell** (items 1, 2, 4, 8, 90 ka shuru) → LV-F1, LV-A1, LV-A6
- Lane A, tokens (§3 Step 1): `brand/src/tokens.css`, `base.css`, `kit.css`, `web/src/styles.css`, `console/src/styles.css`, `learn/*.css`, nayi `tokens.test.ts`. Saath me Learn + exam + console baselines. Ye lagbhag 160+ Learn shots hain, upar se exam aur console; sab owner dekhega.
- Lane B, kit (§3 Step 2): contest files ko chhod kar.
- Lane C, console shell: `App.tsx` nav ADMIN-PANEL §2 ke hisaab se: Dashboard / Content / Review queue / Factory / Learners / Commerce / Community / Contests / AI / Analytics / Notifications / System. `Practice.tsx` ke 17 tabs inhi groups me jayenge.
- Lane D, learn_settings (0097):
  - store, API `GET /practice/:site/learn-config`, console page "Learn settings" (lazy chunk).
  - Har screen ke liye: on/off/Soon, kram, sign-in chahiye ya nahi. Saath me freezes/mahina, coin rules, aur social-proof floor.
  - Web me `LAUNCH_MODE` ki jagah ye config padha jayega. Default wahi rahega jo aaj hai ("sirf Aaj + Course").
- Announcements banner (0098) 3 bhasha ke saath.
- **Done kab:** admin se screens on/off ho sakein; koi bina-mock glow, gradient ya blur na bache; console aur Learn ek product jaise dikhein; exam UI me koi regression na ho; baselines owner ne approve ki hon.
- **Screens kholna Done ka hissa nahi.** Plan, revision, lists, notes, sheet, practice, sql, aptitude aur potd tabhi khulenge jab owner haan kahe. Aptitude F6 (`PENDING_PACKS`) ke baad, POTD console schedule bharne ke baad. Screen khulne se uska admin side ✅ nahi hota.

**TP1: Core learning loop** (3, 7, 20, 22–23, 25, 27–41, 43–45, 47–53) → LV-E3, LV-E4, LV-E5, LV-E8, LV-E9, LV-E13, LV-F4, LV-M1, T14
- Catalog (0099): hub → roadmap → course/sheet → section → sub-section → item. Isse `courses.ts`/`launch-course.ts` hat jayenge. Console me drag-reorder builder, 3 bhasha ke saath.
- **Console content ke liye NEXT-UI ke slices hi chalenge, naya parallel schema nahi:**
  - P17: content list + item page
  - P26: review previews + "missing language"
  - P28: picture library
  - P29a–P33: editor JSON/Form, 3 bhasha
  - `content-manager.ts`
- Problem extras (MCQ, hints, doubts, similar, companies, level, video) P29 ke Form editor ke fields banenge. 0100 tabhi aayega jab ye ho na sake.
- Lesson editor me video aur TOC.
- Promo CMS (0098 ka hi hissa).
- Global search API.
- #49 editor tabs/format/fullscreen/guide/sample-hidden; #31 meta (modules, quizzes, ghante).
- **Done kab:** owner console se poori sheet/course 3 bhasha me bana kar publish kar sake, bina code change.

**TP2: Engagement** (5, 42, 69–72) → LV-B10, LV-A5
- Lighter/freeze aur milestones. **Milestones aur inaam hamare apne honge**, TUF ki 7…1000 ladder ya T-shirt/hoodie wali seedhi nahi; sirf "streak → asli inaam" wala pattern lenge.
- Stored badges with categories (0101); leaderboard rules (0102).
- Achievements page: leaderboard / badges / rewards.
- Rewards ke liye CoinStore fulfilment dobara use hoga (Finance role).
- Discussion tab + likes (Moderator role).
- Console: badge catalogue (haath se dena/wapas lena) aur streak ka manual fix.
- **Public leaderboard under-18 DPDP review (s.9) ke baad hi.**

**TP3: Planner** (6, 9–19) → LV-E1 (LV-M4 AI hissa faisla 4 ke baad)
- #6 pehle dobara socho: TUF ka Daily Planner 18 Dec ko hat raha hai (TUF-STUDY §1). Ise #16–#18 me milao.
- Wizard v2 (0103): subject × level matrix, ghante, "remove what I know".
- Sprint dashboard, adjust plan ya break.
- Workspace task bar.
- Console: plan templates, sawal, break policy (3 bhasha).

**TP4: My Space + profile + company** (26, 54, 65, 68, 74–77, 89) → LV-E10, LV-E11
- Profile + heatmap, lists aur smart list.
- Companies aur experiences screens Learn v2 me (abhi stubs hain).
- **Public profile DPDP review ke baad hi.**
- Bahar ki sites ka sync (#91) is phase me nahi hai.

**TP5: Account + help** (40/48 bug, 62, 67, 78, 80, 81, 83) → LV-A2, LV-R6
- `learner_sessions` me UA, ip_hash aur last_seen; revoke (0104). **Coordinates na store honge na dikhenge.** GeoIP se sheher dikhana alag faisla hai, aur login history DPDP review ke baad.
- Preferences.
- My reports + triage queue (Support role) + help CMS + outage banner (0105).

**TP6: Contests, jo baaki hai** (73) → LV-E12, LV-F13
- Wizard, live, review, results aur downloads pehle se bane hain. TP6 sirf pehle test contest ke pass hone ke baad.
- Baaki:
  - Learn shell aur kit me laana (`.ct-btn` alias, `ContestKit` → `admin-kit`)
  - rating: `prep-community.ts:35-111` ka Elo port karna (0106; `ContestResults.tsx:233`)
  - contest ke baad editorial release
  - virtual/upsolve
  - practice contests ko proctored system me merge karna, aur usme rating history, badges (`first_contest`, `podium`, `rating_1600`) aur `CONTEST_RANK_COINS` bachaye rakhna

**TP7: Content-heavy** (55–61, 63, 66) → LV-E6, LV-E7, LV-E8, LV-K1
- Aptitude theory, cheat sheet, timed sets/mocks (0107). Ye F6 approval ke baad.
- Core CS course + quiz builder.
- IDE aur Saved code (0109).

**TP8: Bahar ke pages + paisa** (84–88) → LV-F2, LV-R3, LV-M7
- Landing aur blog CMS (0108), prerender/SSR ke saath (web Vite SPA hai, isliye SEO ke liye zaroori).
- Pricing, referral, Hall of Fame.
- Ye sab faisla 4 badalne ke baad.

## 5. Content: owner kya dega

Hum TUF ka content kabhi nahi likhenge ya copy karenge.

**Format:** `docs/content/CONTENT-FORMAT.md` ka bundle, JSON ya ZIP, 20 MB tak. Isme DSA, SQL, MCQ, lesson, project aur system-design items aate hain, EN/HG/HI ke saath.

**Flow:**
1. Console → Bulk upload (`BulkUpload.tsx`).
2. Lagbhag 20 machine gates chalte hain (missing language flag bhi).
3. Item draft ban jata hai.
4. Reviewer publish karta hai (2FA ke saath).
5. TP1 (P17/P29) ke baad console me edit bhi ho sakega.

**Nayi kinds** (format TP1/TP7 me add hoga):
- catalog/roadmap JSON
- aptitude theory, cheat-sheet aur set/mock
- course + quiz
- problem extras: MCQ, doubts, follow-ups, facts
- badge art
- help/FAQ
- landing copy

**Owner ko dena hai:**
- videos (host ka faisla bhi)
- company reports
- lesson text (Faisla 11: owner ke writers)
- badge/reward art aur apni reward list
- testimonials, sirf asli aur consent ke saath (DESIGN-SYSTEM §9 fake counts aur quotes mana karta hai)
- POTD schedule
- aptitude pack ki manzoori (F6)

## 6. Owner ke faisle chahiye

1. **TUF-parity scope ki haan**, aur launch screens ka badlav (F3 + 30 Nov "sirf Aaj + Course"). Ye PREP-TRACKER "Faisle" me likhna hai. Saath me har screen kholne ki alag haan; aptitude ke liye F6 bhi.
2. **Contest go-live (is hafte, sabse pehle):**
   - O33 2FA
   - Privacy notice
   - `integrity_min_reviewers=1`
   - `TRUST_PROXY_HOPS=2`
   - `EXPORT_PART_MB=45`
   - SMTP
   - judge sizing (p95 17–18 s)
   - LiveKit/SEB
3. **Faisla 4 (launch free):** Pricing, referral aur AI credits TP8 tak band. Kya abhi bhi yahi rahega?
4. **`ANTHROPIC_API_KEY` + `TUTOR_COMING_SOON`:** kab khulega? Ise TP0 me admin switch banayein?
5. **Inaam:** apne milestones aur saaman (TUF ki ladder nahi), budget, address collection, fraud niyam (TP2).
6. **DPDP, under-18 (s.9) lawyer review:** ye Ruka hua kaam me pehle se hai. TP2 ka public leaderboard, TP4 ka public profile aur TP5 ki login history isi par ruke hain. GeoIP se sheher dikhana ya nahi, ye alag faisla hai; coordinates kabhi nahi.
7. **Social-proof floor:** #23, #30, #33 kis sankhya ke neeche chhupein.
8. **Hall of Fame / experiences:** consent ka text.
9. **AI ki pehchaan:** violet aur Sparkles rahe ya apna Sahayak mark? Learn top bar ka blur rahe ya hate? (DESIGN-SYSTEM/mock edit.) LV-F1 ka "glow, glass" wording bhi isi ke saath badlega.
10. **Production:** `vars.VITE_LEARN_V2` kab on hoga? Tab tak production purana UI dikhata hai.
11. **Video hosting, aur 1,662 pending editorials.**
12. **Old practice app kab retire hoga.** Hua, 1 Jan 2027: Learn wale build me wo kahin se nahi khulti (tracker 226).
13. **Bahar ki coding sites (#91):** sirf Codeforces/GitHub API, aur LeetCode/CodeChef link + self-report. Kab?

## 7. Is hafte kitna (Mangal 15 – Ravi 20 Dec)

**Sudhaar (coordinator, 15 Dec):** neeche ka andaaza pehle owner-merge maan kar likha tha. Faisla 9 se merge Claude karta, isliye Ravivar tak TP0 poora + #4 + catalog (0099) ka backend realistic hai: rows se ~10–12%, kaam ke wazan se ~10%. Usage limit (reset 22 Dec) sabse bada khatra hai; 90% par rukna.

**Aadhar:**
- `LEARN-HANDOFF.md` §5 ke hisaab se 8-lane wave ≈ 1–2 din.
- Contest ki 9 lanes ≈ 1.5 din, upar se 7 din usage-limit stall.
- Ek saath 2 agents, CI 25–35 min/PR.
- Merge faisla 9 se Claude karta (CI hara hote hi), isliye owner review ka intezaar nahi; sirf owner ke kaam (2FA, env, content) par rukna.
- Limit reset 22 Dec hai, isliye hafte ke aakhir me limit lagne ka risk asli hai.

| Din | Kaam |
|---|---|
| Mangal 15 | Plan owner ko. Haan milne par: PREP-TRACKER Faisle + Plan entry, HANDOFF/HIRE-HANDOFF me migration reservation. **CR shuru:** private problems + Playwright checks; owner ke steps ki list. Lane D (0097 store + API) shuru. |
| Budh 16 | CR: owner steps ho gaye to run A (unrated Strict). Lane A (tokens, mock alias, exam/console baselines) build + review. Lane D: console page (lazy) + web config read. |
| Guru 17 | CR: run A theek raha to run B (rated). Lane A PR → CI hara → merge. Lane C (console nav ADMIN-PANEL §2) shuru. |
| Shukra 18 | Lane D PR → CI hara → merge. Lane B (kit, contest files ke bina). Announcements banner (0098, 3 bhasha). Stub text saaf. |
| Shani 19 | `visual-update` baselines (Learn + exam + console) → owner dekhe. Lane C PR. Test contest pass ho gaya ho to freeze khule aur `.ct-btn` alias ki lane. |
| Ravi 20 | Buffer (CI/baselines), staging smoke, `LEARN-HANDOFF` + tracker update. Catalog (0099) ki sirf Plan entry. |

**Ravivar tak (owner ke steps aur merges par nirbhar):**
- **Pehla test contest staging par pass**, agar owner ke steps ho gaye.
- TP0 ki 4 lanes `main` me + staging par (faisla 9 se merge), aur catalog backend (0099) ka shuru.
- Item #4 (announcement banner).
- Screens kholna is hafte ka pakka deliverable nahi hai; sirf jo owner haan kahe.

Ye 91 rows ka lagbhag **8–9%** hai. Abhi 3 rows dono taraf poori hain (#24, #64, #73). TP0 + #4 se zyada se zyada rows 1, 2, 4 aur 8 poori hongi, yaani ~7–8 rows. #90 L size ka hai aur sab phases me faila hai. Kaam ke wazan (effort) se ~6–8%.

**Is hafte nahi hoga:**
- catalog backend (0099) aur TP1 ka baaki: sheet 2-level UI, P17/P29 editors, roadmap screens
- TP2–TP8 sab: streak/badges/leaderboard, planner v2, My Space, profile, account/help, aptitude mocks, Core CS, IDE, landing/blog/pricing
- contest rating port, contest ko Learn shell me laana
- production flip

**Baaki plan ka andaza:** limit reset (22 Dec) ke baad TP1–TP5 ke ~5–7 hafte, aur TP6–TP8 ke ~3–4 hafte. Isme owner review/merge ka samay shaamil hai. Ye content, F6, DPDP review aur owner ke faislon par bhi nirbhar hai.
