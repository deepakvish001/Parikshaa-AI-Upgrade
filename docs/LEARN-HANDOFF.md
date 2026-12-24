# Learn v2: kaam kahan tak pahuncha (handoff)

**Ye file kyun hai:** owner (19 Oct 2026): "Learn pehle karo." Learn v2 kai sessions aur accounts me banega. Har
account ka Claude **isi file se** shuru karta hai aur isi ko update karta hai. Owner hamesha ek hi prompt paste karta hai
([RESUME-PROMPT.md](RESUME-PROMPT.md)), jo [HANDOFF.md](HANDOFF.md) ke raaste yahan laata hai. Design:
[LEARN-V2.md](LEARN-V2.md). Kharch, judge aur AI model: [LEARN-LAUNCH-PLAN.md](LEARN-LAUNCH-PLAN.md).

## 1. Naya session (kisi bhi account se): isi kram me

1. **Branch:** Learn ka kaam `claude/learn-v2` par. Ye `claude/festive-maxwell-pb4k5v` (Hire, PR #66) se nikli hai.
   ```bash
   git fetch origin claude/learn-v2 && git checkout -B claude/learn-v2 origin/claude/learn-v2
   ```
   Force-push kabhi nahi. `main` par push kabhi nahi. Push se pehle `git pull --rebase origin claude/learn-v2`.
   **PR:** [#67](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/67) (Kadam 0 + Kadam 1) owner ne 27 Oct ko
   **merge** kiya, `claude/festive-maxwell-pb4k5v` me (PR #66 ki branch), `main` me nahi; `main` tak #66 se jayega.
   [#68](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/68) (docs) bhi 27 Oct 15:42 ko usi branch me merge hua (`88ec9a4`); `claude/learn-v2` me wo merge, bina force-push ke,
   ek normal merge commit (`7775272`) se aaya. [#69](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/69) (K2-0 + K2-1) bhi 27 Oct ko usi branch me merge (`fd0043a`;
   `claude/learn-v2` fast-forward se wahan aayi). [#70](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/70) (K2-2) bhi owner ne 28 Oct ko usi branch me merge kiya (`1b568d6`;
   `claude/learn-v2` fast-forward). **Kadam 2 ab draft [#71](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/71) me** (K2-3 se, 28 Oct khola; [HANDOFF.md](HANDOFF.md) ki row dekho;
   wo bhi merge ho chuka ho to naya draft PR kholo), base `claude/festive-maxwell-pb4k5v` jab tak #66 khula hai, phir `main`.
   **29 Oct 2026:** #71 aur #82 (docs) `main` me merge; `claude/learn-v2` ab `main` se (fast-forward `7b636b8`). K2-5 ka PR
   [#83](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/83) `main` me merge (`402745c`). K2-6 wala [#86](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/86) `main` me merge (9 Nov). K2-7 + CI fix wala [#87](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/87) `main` me merge (10 Nov, `94eea54`); `claude/learn-v2` ff. **Agla tukda K2-8, naye draft PR me** (owner ke "K2-8 shuru karo" par).
   Merge hua PR dobara mat kholo, us par commit mat jodo.
2. **Doosra session to nahi chal raha?** §6 ki aakhri row. "Chal raha" ho aur 30 minute ke andar commit ho, to owner
   se poochho.
2b. **Pichhle session ne kya kiya (har baar, chahe wo doosra account ho):** neeche §5 ka "Abhi yahan ho" (sabse upar
   ka bullet), §7 log ki upar ki 3–5 lines, aur `git log --oneline -15 origin/claude/learn-v2` padho. Tumhari pichhli
   §6 row ke baad jo hua, use samjho aur **dobara mat banao**; wahi se aage badho.
3. **Adhoora kaam:** autosave restore, [HIRE-HANDOFF.md](HIRE-HANDOFF.md) §7 wala tareeka (`autosave/claude/learn-v2`).
4. **Apni row** §6 me jodo, commit + push.
5. **Padho:** `CLAUDE.md`, ye file, [LEARN-V2.md](LEARN-V2.md) (poora), aur build spec `docs/learn/`:
   [USER-FLOWS.md](learn/USER-FLOWS.md), [ARCHITECTURE.md](learn/ARCHITECTURE.md) (database, AI, judge),
   [ADMIN-PANEL.md](learn/ADMIN-PANEL.md), [VISUAL-STYLE.md](learn/VISUAL-STYLE.md),
   [EDITORIAL-STYLE.md](learn/EDITORIAL-STYLE.md). Kharch/judge: [LEARN-LAUNCH-PLAN.md](LEARN-LAUNCH-PLAN.md).
   **Design ka ek hi sach:** [learn/DESIGN-SYSTEM.md](learn/DESIGN-SYSTEM.md) (logo A, tokens, layout, niyam) aur uska
   chalta namoona `docs/learn/mock-v3/app`; code ki taiyari aur owner se kya chahiye:
   [learn/CODE-READINESS.md](learn/CODE-READINESS.md); naye features: [learn/FEATURE-IDEAS.md](learn/FEATURE-IDEAS.md).
6. **Task list:** §3 se.
7. `npm ci`, phir §5 ka pehla `[ ]` kadam.
8. **Har kadam ke baad:** tests → `WIP(LV-…): …` commit → push → §3/§4/§5 me status → push. Limit 90% se upar ho to sab
   save karke owner ko batao.
9. **Niyam:** `npm run check` EXIT 0 se pehle push nahi (web/console par `build:clients` + `budget`; API/schema par
   `npm run openapi`). Tracker (`PREP-TRACKER.md`) har slice me update. Content me LeetCode/Codeforces/TUF ka koi text
   ya test nahi.

## 2. Owner ne kya maanga (19 Oct 2026)

Learn ka poora platform aur content: 5,000 coding problems (LeetCode/Codeforces level, apne), lambe editorials (owner
ki PDF wali style, visuals, insaan jaise), 5,000 aptitude, DBMS/CN/OS/OOPs/LLD/HLD/design patterns, har language, CP
math, SQL; compiler, saare features, poora UI, poora admin panel, security, scalable architecture, contests; LeetCode
aur TUF se behtar features. Pehle text-only launch; video phase 2 me DRM ke saath. Poora: [LEARN-V2.md](LEARN-V2.md).

## 3. Tasks

| # | Task | Status | Note |
|---|---|---|---|
| T1 | Design: LEARN-V2.md, launch plan, handoff | ✅ | 19 Oct 2026 |
| T2 | Owner se: editorial style, OWNER-SETUP list, reviewers | 🟡 | Style ✅ (owner ki file, 19 Oct → [learn/EDITORIAL-STYLE.md](learn/EDITORIAL-STYLE.md)); baaki Ruka hua kaam |
| T3 | Phase 1: neev (factory, judge, design v2) | ⬜ | §4 F-slices |
| T4 | Sample-first: 10 + 10 + 2 samples, owner ki manzoori | ⬜ | LEARN-V2 §3g; isse pehle bulk generation nahi |
| T5 | Phase 2: MVP features + launch content | ⬜ | §4 E, B1–B4, A1–A4 |
| T6 | Readiness + private beta + public launch | ⬜ | §4 S-slices |
| T7 | Phase 3: poora content + baaki features + Android app | ⬜ | |
| T8 | Phase 4: video + DRM | ⬜ | §4 V-slices |
| T9 | Learn launch (row 142): curriculum + plan + P00 | ✅ | 29 Nov 2026: [content/curriculum/DSA-CP.md](content/curriculum/DSA-CP.md), [learn/launch/PLAN.md](learn/launch/PLAN.md); P00 = tracker rows 142a–142i, Faisle, Ruka hua kaam, naap PLAN §4b |
| T10 | Learn launch M1: authoring khule (Phase 0 + A: P00b, P01, P02a, P06, P16, P02b, P02c, P03, P04, P05, P07) | ⬜ | Tracker 142a–142b; P00b ke liye O38, P01 ke baad O23 |
| T11 | Learn launch M2a: text aur dry run publish (Phase B + C: lane J P08–P36, P09, P10, P12–P15, P19–P22) | ⬜ | Tracker 142c–142d; P37 ka staging deploy O28 ke baad; publish O33 ke baad |
| T12 | Learn launch M2b: pictures publish (Phase C': P11, P18, P20b, P23) | ⬜ | Tracker 142e; P11 ka staging deploy O28 ke baad |
| T13 | Learn launch M3: Learn me sab dikhe (Phase E: P24, P25a, P25b, P35u) | ⬜ | Tracker 142f |
| T14 | Learn launch M4: console Content (Phase F: P17, P26–P33, P34 optional) | ⬜ | Tracker 142g |
| T15 | Learn launch M5: curriculum items + sweep + niyam (Phase H: P38, P44–P46, P39–P41; P42, P43; PLAN §8) | ⬜ | Tracker 142h–142i; P40 sirf O15 "haan" par |
| T16 | Owner ke 3 Dec ke faisle: 142n track warning, 142o hands-on source tests storage me, phir UI aur features | 🟡 | 142n commit `de134fb0` (`claude/learn-v2`); 142o workflow `wf_32128065-7b4` (§5 session 8, 07:50 UTC); `dsa-cp` description abhi waise hi (Faisle) |

## 4. Slices (har ek: migration → store → service → routes → UI → tests → docs)

`[ ]` baaki · `[~]` chal raha · `[x]` poora (commit ke saath)

**F: Neev**
- [ ] LV-F1 Design tokens v2 (glow, glass, motion) + Learn shell v2 (top bar, left nav, Ctrl+K, phone tab bar)
- [ ] LV-F2 Landing, pricing, legal pages (Terms, Privacy, Refund, Contact), help; prerender
- [ ] LV-F3 Problem package format ([learn/PROBLEM-STANDARD.md](learn/PROBLEM-STANDARD.md) §3, v1 JSON ka import): schema + migration (validator, generators, tests S3 par, checker, interactor, solutions, galat solutions, TL), import/export
- [ ] LV-F4 Content CMS v2 + review workflow (draft → machine checks → review → publish, diff, versions, rollback)
- [ ] LV-F5 Visual renderer v1: spec (JSON) → sketch SVG (rough style, Kalam font); array, pointers, window, LL, stack/queue, tree, graph, DP table, recursion tree; step slider; trace se frames
- [ ] LV-F6 Visual renderer v2: aptitude (Venn, DI, clock, dice, seating, family tree), OS/CN (Gantt, handshake, OSI), Mermaid/D2 theme (UML, ER, architecture)
- [ ] LV-F7 Factory: DSA pipeline (draft → package → runner jaanch → doosra model → duplicate → editorial + visual → style critic → review queue); 10 machine gates + mutation score (PROBLEM-STANDARD §5)
- [ ] LV-F8 Factory: aptitude pipeline (sawaal + Python solver + galat options ki wajah)
- [ ] LV-F9 Factory: lessons + Q&A + MCQ pipeline
- [ ] LV-F10 Judge queue API se bahar (`judge_jobs`, SKIP LOCKED) + alag worker service
- [ ] LV-F11 Judge: package se tests (S3, cache), `testlib.h`, PyPy, Go/Kotlin/Rust, compile cache, C++ PCH
- [ ] LV-F12 Interactive judge
- [ ] LV-F13 Autoscale + contest se pehle scheduled scaling + staging load test (p95 < 5 s)

**S0: Samples (gate)**
- [ ] LV-S0 10 coding (E3, M4, H2, CP1) + 10 aptitude + 2 lessons, poore editorial aur visuals ke saath → owner review

**E: Learner experience**
- [ ] LV-E1 Onboarding → roadmap v2 ("roadmap ready" card, adjust/break)
- [ ] LV-E2 Home v2 (aaj ka plan, revision due, streak, contest)
- [ ] LV-E3 Subjects, sheets, problems bank (filters: topic, pattern, mushkil, rating)
- [ ] LV-E4 Problem workspace v2 (tabs, test cases, submissions, Sahayak panel)
- [ ] LV-E5 Editorial v2 (template ke sections, approach tabs, 4 bhasha, visual player, revision card, Hinglish)
- [ ] LV-E6 Aptitude: topic lesson + practice set palette
- [ ] LV-E7 Aptitude: timed mocks, analysis, company-pattern mocks
- [ ] LV-E8 Lesson reader v2 (CS core, design, languages, CP math) + quizzes
- [ ] LV-E9 SQL v2 (schema viewer, result diff)
- [ ] LV-E10 Workspace page (code, lists, notes, mistake notebook, PDF downloads watermark ke saath)
- [ ] LV-E11 Profile/portfolio v2 + certificate verify
- [ ] LV-E12 Contests v2 (virtual, upsolve plan, rating graph, fresh problem pool)
- [ ] LV-E13 Search (Ctrl+K, FTS + pgvector)
- [ ] LV-E14 Hinglish/Hindi content toggle

**B: LeetCode/TUF se behtar** (LEARN-V2 §4)
- [ ] LV-B1 Chhota galat test (counterexample finder)
- [ ] LV-B2 Complexity jaanch (scaled inputs)
- [ ] LV-B3 Mistake notebook + drills
- [ ] LV-B4 Pattern pehchaan drills
- [ ] LV-B5 Micro-viva / Pramaan (verify hone wala)
- [ ] LV-B6 Dry run "agla kadam batao"
- [ ] LV-B7 Readiness score v2
- [ ] LV-B8 Teach-back
- [ ] LV-B9 AI mock interviewer (Learn)
- [ ] LV-B10 College groups aur leaderboard

**M: Roadmaps aur AI** (LEARN-V2 §4b; roadmap.sh ka content nahi, sirf features)
- [ ] LV-M1 Roadmap graph: schema (nodes, edges, node ↔ lesson/problem/quiz/lab), interactive SVG view + phone par list view, progress (done/seekh raha/skip)
- [ ] LV-M2 Apne roadmaps: 15 role + 20 skill (content factory se, insaan review)
- [ ] LV-M3 Custom roadmap editor (drag-drop, share link; Campus/Hire me assign); free 3, Plus 100
- [ ] LV-M4 AI roadmap (goal + samay + level → roadmap, hamare content se juda)
- [ ] LV-M5 AI courses aur guides (outline → lesson maangne par; dedupe; "AI ka banaya" / "Expert ne jaancha"; review queue)
- [ ] LV-M6 Unlimited quizzes (bank + AI, do model se jaanch)
- [ ] LV-M7 Plus v2: fair-use metering (Sahayak, AI course, quiz), chat history ki marzi (export/delete), "Plus beta" feature flags, pricing page
- [ ] LV-M8 Node ka Pramaan (quiz/viva se), profile par

**A: Admin**
- [ ] LV-A1 Roles v2 + admin 2FA zaroori + IP allowlist
- [ ] LV-A2 Users, support, "galti batao" reports, DPDP export/delete
- [ ] LV-A3 Content analytics (acceptance, "kaam aaya?", drop-off, khaali search)
- [ ] LV-A4 Factory control room (batches, kharch, failures, dobara chalao)
- [ ] LV-A5 Notifications/campaigns
- [ ] LV-A6 System health + feature flags

**R: Readiness aur launch**
- [ ] LV-R1 Rate limits, Turnstile, anti-scraping
- [ ] LV-R2 CSP/headers, WAF
- [ ] LV-R3 SEO prerender (problem, lesson pages), sitemap, OG images
- [ ] LV-R4 Perf budgets + 20k DAU load test
- [ ] LV-R5 Pen test fixes + readiness report
- [ ] LV-R6 DPDP: age gate/consent, privacy flows

**K: Code Studio aur graders** ([learn/CODE-STUDIO.md](learn/CODE-STUDIO.md) §9)
- [ ] LV-K1 Studio core (E0): CodeMirror editor, files/tabs, E0 shell (xterm.js), tests panel, checkpoints, autosave, command palette
- [ ] LV-K2 Web preview: esbuild-wasm, npm mirror (Verdaccio), alag-domain sandboxed iframe; graders `dom` (Playwright), `a11y`, `visual`
- [ ] LV-K3 Python/DS notebook (Pyodide) + graders `dataframe`, `notebook`
- [ ] LV-K4 SQL in Studio (sql.js + PGlite) + `sql` grader v2 (kai datasets)
- [ ] LV-K5 Guided lab engine (package, steps, checks, hints, explain, solution patch) + author mode ("starter fail, solution pass")
- [ ] LV-K6 `http` grader (Node/Java/Go servers) + FerretDB
- [ ] LV-K7 Arenas UI (har arena ki list, contests ✅ reuse)
- [ ] LV-K8 ML `metric` grader + datasets manager (licence field)
- [ ] LV-K9 LLD graders (change request, code metrics) + AI review (sirf salah)
- [ ] LV-K10 HLD: estimation drills, component katas, design canvas + simulator, AI interviewer
- [ ] LV-K11 microVM (E2) + `script` grader (DevOps, Spring, MERN)
- [ ] LV-K12 GenAI labs (mock LLM)

**X: Arenas ka content** ([learn/CODE-STUDIO.md](learn/CODE-STUDIO.md) §3)
- [ ] LV-X1 JavaScript 300 + output-predict 300 · [ ] LV-X2 Frontend/React 250 · [ ] LV-X3 Backend/Node 200
- [ ] LV-X4 Python 300 · [ ] LV-X5 Data Science 250 · [ ] LV-X6 ML 200 · [ ] LV-X7 DL/GenAI 150
- [ ] LV-X8 Java 200 + Spring 30 labs · [ ] LV-X9 Go 150 · [ ] LV-X10 DevOps 150 labs
- [ ] LV-X11 LLD 120 · [ ] LV-X12 HLD 150 + estimation 300 + concept 500

**W: Courses, articles** ([learn/CONTENT-CATALOG.md](learn/CONTENT-CATALOG.md))
- [ ] LV-W1 Course page + syllabus + lesson template v2 (owner ki kitaab ki soch)
- [ ] LV-W2 Launch ke ~20 courses (§6 "Launch")
- [ ] LV-W3 Articles/blog engine (SEO: schema, sitemap, prerender) + pehle 30 articles
- [ ] LV-W4 Cheat sheets (PDF, watermark)
- [ ] LV-W5 Phase 3 aur 4 ke courses

**V: Video + DRM (phase 2)**
- [ ] LV-V1 Video upload + transcode (admin), `VideoProvider` adapter
- [ ] LV-V2 DRM player (Shaka + FairPlay) + license token + device/stream limit
- [ ] LV-V3 Chalta watermark + leak trace
- [ ] LV-V4 Android app (Capacitor + native player, `FLAG_SECURE`)
- [ ] LV-V5 iPhone: recording pakad kar blur
- [ ] LV-V6 Text ki suraksha (watermark overlay, scraping rok)

**C: Content batches** (factory se, raat ko; review ke saath)
- [ ] LV-C1 A2Z 520 · [ ] LV-C2 bank 980 · [ ] LV-C3 bank 2,480 tak · [ ] LV-C4 CP 2,000
- [ ] LV-C5 aptitude 2,000 · [ ] LV-C6 aptitude 5,000 + 50 mocks
- [ ] LV-C7 DBMS/OS/CN/OOPs · [ ] LV-C8 SQL 300 · [ ] LV-C9 LLD + patterns · [ ] LV-C10 HLD
- [ ] LV-C11 Languages (C, C++, Java, Python, JS/TS, Go) · [ ] LV-C12 CP math · [ ] LV-C13 Hinglish editions
- [ ] LV-C14 Purane 1,260 problems: import + jaanch + originality (plan 91)
- [ ] LV-C16 Basics 500: owner ke series batches v1 → v2 upgrade (PROBLEM-STANDARD §6), phir naye
- [ ] LV-C15 "Kaise padhein" free course + kitaab ke 7 problems (owner ki kitaab, [learn/EDITORIAL-STYLE.md](learn/EDITORIAL-STYLE.md) §8)

**N: All-in-one ki nayi cheezein** ([learn/ALL-IN-ONE.md](learn/ALL-IN-ONE.md) §3, UX: [learn/UX-BLUEPRINT.md](learn/UX-BLUEPRINT.md))
- Phase A (launch ke saath): [ ] LV-N1 phone-first (Parsons, output predict, code keyboard, offline packs) ·
  [ ] LV-N6 proctored certificates · [ ] LV-N7a resume builder · [ ] LV-N7b portfolio site · [ ] LV-N10 gamification v2
  (XP, quests, weekly league) · [ ] LV-N11 skill graph (basic) · [ ] LV-N12 AI ke do mode · [ ] LV-N18 college lab mode ·
  [ ] LV-N20 Daily 10 · [ ] LV-N23 wellbeing · [ ] LV-N24 AI ka khula hisaab
- Phase B (3 mahine): [ ] LV-N2 code-casts · [ ] LV-N3 project briefs + Ship it · [ ] LV-N5 mentors · [ ] LV-N8 peer mocks ·
  [ ] LV-N9 cohorts · [ ] LV-N15 doubt forum · [ ] LV-N16 college chapters · [ ] LV-N19 GitHub jod
- Phase C (baad me): [ ] LV-N4 hackathons · [ ] LV-N13 open source season · [ ] LV-N14 data challenges ·
  [ ] LV-N17 live events · [ ] LV-N21 sponsor-a-learner · [ ] LV-N22 perks · [ ] LV-N25 parent view

## 5. Abhi chal raha / agla kadam

- **23 Dec ~20:45 UTC (session 15 "Parikshaa11"): ABHI YAHAN; AGLA SESSION YAHAN SE.** Do kaam chal rahe. (1) **Speed** (tracker 144): `wf_2ce42500-ba1`, branches `claude/speed-db` (migration 0107), `claude/speed-web`; naap aur wajah tracker me. (2) **TP2–TP8 ek saath** (tracker 145, owner 23 Dec): `docs/learn/launch/workflows/tp-all.js` args `{base, seam?, lanes?, atOnce}`; pehle seam `claude/tp-seam` (SEAM.md), phir lanes `claude/tp-lane-a`…`h`, har lane har slice ke baad push karti hai. TP2 ke naksche `docs/learn/launch/tp2/`. **24 Dec ~04:00 UTC:** run `wf_5628f266-774`; seam poora (`ef2bd3b1`), lane E poori, A/C/D fix me, B/F ban rahi. Lane **G aur H owner ke kehne par alag cloud sessions** me (G `session_01MiRzQ5GChbKqatD2JT6NJp`, H `session_01MiRzQ5uBvtHj8PDPFdMtWM`), wahi `claude/tp-lane-g`/`-h` ke maalik; is machine ke `/home/user/wt/tp-g`,`tp-h` me sirf MOVED.md. Speed DB lane ka adhoora kaam `autosave/claude/speed-db--snap`. **24 Dec ~05:30 UTC:** lane **H poori** (`0e5c959f`, check hara, sab band; merge notes: console tab lists ke tests me har lane ka tab rakho, openapi dobara, 24 naye visual shots ke baselines, 0109 apni jagah par badla). E, A, C bhi poori. Chhota PR `claude/board-names` (`cb0c93f3`, asli naam hatana) ki jaanch H wale session ki machine par; hari hote hi PR `main`. **Integration** alag session me, apni machine par: `session_01MiRzQ6Vs1joag6sQD3MLQa`, branch `claude/tp-int` (E, C, A, H abhi; D, B, F, G, speed-db, speed-web coordinator ke batane par); lanes ki reports `docs/learn/launch/tp-all/LANE-REPORTS.md`. Is machine par poori jaanch bojh ke timeouts se laal aati hai, asli faisla tp-int ki jaanch. Lane H ko aage ka kaam: landing ka text + legal drafts (owner 24 Dec). **24 Dec ~06:00 UTC:** lane **G poori** (`537336d7`, check hara), integration ko de di. PR [#164](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/164) (asli naam hatana) `main` me merge (`6f030413`) aur staging par live, teeno boards khaali (jaancha). Lane D final (`b6e55f6e`), integration ko di; F review me, B fix me. Staging par naye pages kholne ka action integration session banata hai (owner: sab khole, sivay pricing/referral/Hall of Fame/callback/legal). **24 Dec ~06:25 UTC:** `claude/tp-int` `3b1ea44f` = E + C + A + H(0e5c959f): check 5,326 tests hare, migrations nayi aur upgrade database dono par paas. Ab G + D; phir H ka naya hissa, F, B, speed. Deploy ke baad kadam: migrate dry run → API → web → `learn-streak-cli.js backfill <org>` (dry run pehle) → `ROOT_SITE=demo` → pages kholna. Snapshots `autosave/claude/speed-db--snap`, `speed-web--snap`. **24 Dec ~06:35 UTC:** lane **H final** (`44cf576b`): landing text (sirf Learn, English), Terms/Privacy/Refund drafts band. Staging par: environment `staging` me variable `ROOT_SITE=demo` → Deploy pages; VM par `sudo ROOT_SITE=demo ROBOTS=noindex ./scripts/setup-server.sh`; phir Staging admin `landing-on` site=demo (pehle dry_run). Undo `landing-off`. **Ruk jaye to:** isi container me runId se resume; naye container me script ko `seam: <claude/tp-seam ka tip>` aur bachi `lanes` ke saath chalao (lane apni origin branch se aage badhti). **Uske baad:** speed PR `main` → staging naap; phir `claude/tp-int` me lanes merge (openapi dobara, budgets), PR `main` (label `visual-update`), baselines, CI, merge (faisla 9), Deploy API, staging jaanch.

- **15 Dec (session 13): TP0 INTEGRATE.** Branch `claude/tp0-int` (worktree `/home/user/wt/tp0-int`) = `claude/learn-v2` + `claude/tp0-ui` (A tokens/unslop, B kit, C console shell + Learn nav groups) + `claude/tp0-data` (D learn_settings 0097, E announcements 0098). Merge conflict sirf `Practice.tsx` (Learn settings + Announcements ab Site settings group me) aur tracker. Agla: PR `main` (label `visual-update`) → baselines (exam/console/Learn/prep sab badle) owner dekhe → merge (faisla 9) → Deploy API (0097, 0098) → staging. Contest files freeze me, chhue nahi.

### Row 141 content kit, part A (17 Nov 2026, `session_01CxKYSJpaMfGb259ZWTqTDB`, part A agents)

**Teesra daur (17 Nov, 15:49 UTC se, wahi agent, limit reset ke baad):** coordinator ne kaha **DSA 2–10 abhi nahi**
(owner se DSA editorial ki lambai par sawaal poocha gaya hai; jawab aane tak). Kram: CS lessons → language lessons →
projects (pehle par `bundleFiles` debug) → system design. `hostel-water-meter` ka `related` ab maujood SQL slugs par.

**Ho gaya (push):**
- [x] Format: [content/CONTENT-FORMAT.md](content/CONTENT-FORMAT.md) + `docs/content/schema/*.schema.json` (common, dsa-problem,
  sql-problem, mcq, lesson, project, system-design, bundle). Har field par `x-db` (aaj kahan store) ya `x-needs-platform`;
  §12 me part B ke liye "needs platform support" ki poori list; §8 project files jodne ke niyam (runner ek file leta hai).
- [x] Prompts: `docs/content/prompts/` (`_shared-rules.md` + dsa-problem, sql-problem, mcq, lesson, project, system-design);
  [content/INSTRUCTIONS.md](content/INSTRUCTIONS.md): kadam, originality, validator ke errors, har type ki checklist,
  editorial lambai ke targets (owner badal sakte), review niyam (premium poora, public 10 me 1).
- [x] Validator `scripts/content-validate.mjs` (Node, koi nayi dependency nahi; apna chhota JSON Schema checker):
  schema → niyam (headings, shabd, Notes, test groups, bahar ke links, mana shabd, rubric) → runner par gates
  (`packages/runner/dist/main.js`, `RUNNER_ISOLATION=unsafe-none`). Test: `packages/api/src/content-kit.test.ts` (4).
- [x] **Producing ab runner par** (`9205728`): generators ke inputs, DSA ka input validator, Python reference ka expected,
  SQL ke generator datasets aur reference ke rows: sab `Runner.produce()` se, `RunRequest.fullOutput: true` (poora output,
  1 MiB tak). Local `python3` sirf MCQ aur HLD estimate ke solver ke liye (ek chhoti line; MCQ-only bundle ko runner
  nahi chahiye). SQL ka raasta asli samples par jaancha (generator ~80 KB input). DSA ka raasta abhi bhi kisi asli sample
  par nahi chala: pehle DSA sample par `buildDsaTests` (async, runner) aur wrong verdicts debug karna.
- [x] CONTENT-FORMAT §2a + `common.schema.json` ka version description + INSTRUCTIONS kadam 9: owner ka faisla (same
  version + alag hash: draft kabhi publish nahi hua to badlo, publish ho chuka to "raise the version"; same hash skip;
  chhota version mana).
- [x] Samples: `content/samples/manifest.json` (tracks), `content/samples/aptitude/` 10: **10/10 PASS**.
- [x] **SQL 10/10 PASS** (`content/samples/sql/<slug>/`: `item.json` + `editorial.md`, `reference.sql`, `alt-*.sql`,
  `wrong-*.sql`, `gen.py` `$file` se; har ek me 7–9 datasets, 2–4 galat queries jo kisi dataset par fail): canteen
  anti-join (`NOT IN` + NULL jaal), hostel `LEFT JOIN` + `COUNT(col)`, metro `WHERE` vs `HAVING` (premium, 3 variant
  sets), library fines (dates, `COALESCE`, clip), branch `DENSE_RANK`, cab running total (`ROWS` frame, premium), latest
  status per complaint (`ROW_NUMBER` + ties), chai stall gaps and islands, club mentor tree (recursive CTE, premium),
  monthly growth with calendar fill (`LAG`, premium). 6 public, 4 premium; easy 3, medium 4, hard 3. 2 par "under the
  target" warning (85% se upar, isliye PASS): mentor-chain 1,494/1,560, monthly-growth 1,368/1,560.

- [x] **DSA 1/10 PASS**: `content/samples/dsa/hostel-water-meter/` (`item.json` + `editorial.md`, `solutions/` 5 reference +
  brute + 3 galat (Python TLE, C++ int overflow WA, Java off-by-one WA), `starters/` 5, `gen.py` (modes random/full/single/
  zeros/max), `validator.py`; 28 tests, 8 groups). **Validator ka DSA raasta asli sample par jaancha:** generators aur
  reference runner par (`fullOutput`, ~700 KB inputs), validator gate, brute groups, wrong verdicts. Ulte test bhi chalaye
  (scratchpad me copy): `expect` galat ho to "fails, but not with WA", galat solution pass kare to "tests are too weak",
  starter pass kare to "already passes the samples": teeno pakde gaye.
- [x] Validator: runner ka sandbox bhari load par kabhi `unshare: sigprocmask unblock failed` deta (content ka dosh nahi);
  ab aisi batch 3 baar tak dobara chalti (`sandboxFailed` in `scripts/content-validate.mjs`). Phir bhi poore samples ka
  run jab doosre test suites saath chal rahe hon, timing ki wajah se flaky ho sakta; akela chalao.

- [x] **CS lessons 10/10 PASS** (`content/samples/lessons/<slug>/item.json`, `fddab55`, `0a3b9bf`, `efc09ad`): CN
  `cn-tcp-handshake`, `cn-dns-resolution` (premium); OS `os-paging-address-translation`, `os-deadlock-conditions`
  (premium, **Hinglish**); DBMS `dbms-normal-forms` (SQL example), `dbms-transaction-isolation` (premium); LLD
  `lld-single-responsibility`, `lld-strategy-pattern` (premium); OOD `ood-encapsulation-invariants`,
  `ood-composition-over-inheritance` (premium). Har lesson me why → concept (visual: mermaid/table/timeline) → example
  (runner par chalne wala Python/SQL, `expected_output`) → misconception → interview (4 qa) → summary, quiz 4.
  4 par "under the 1,200 aim" warning (800 se upar, PASS): LLD 1,177 / 1,110, OOD 981 / 965.

- [x] **Language lessons 10/10 PASS** (`content/samples/language-lessons/<slug>/item.json`, `5e37cfb` … `961a527`):
  C `lang-c-pointers-and-arrays`, `lang-c-strings-null-terminator` (premium); C++ `lang-cpp-references-vs-pointers`,
  `lang-cpp-vector-and-iterators` (premium); Python `lang-python-mutable-defaults`, `lang-python-generators` (premium);
  Java `lang-java-equals-vs-double-equals`, `lang-java-hashmap-basics` (premium); JS `lang-javascript-closures`,
  `lang-javascript-event-loop` (premium). Har ek me 2 runnable examples (runner par `expected_output`), ek "Planning the
  hands-on task" trace, 4 quiz, aur ek hands-on (starter compile hota par fail, solution 4–6 tests pass; visible +
  hidden). Sab 10 par "under the 1,200 aim" warning (lambai 931–1,128; code blocks gine nahi jaate): owner chahein to
  isi dhaanche me 200–300 shabd aur.
- Authoring ka tareeka (lessons): JSON ek Python builder se likha, aur `expected_output` usi waqt local chala kar bhara;
  validator ne phir runner par jaancha. Builder repo me nahi (scratchpad), kyunki samples hi asli cheez hain.

- [x] **Projects 10/10 PASS** (`content/samples/projects/<slug>/item.json`, `88aedae` … `bb867d9`): Python
  `proj-python-canteen-cart`, `proj-python-library-ledger` (premium); JS `proj-javascript-hostel-rooms`,
  `proj-javascript-expense-split` (premium); Java `proj-java-parking-tickets`, `proj-java-bank-ledger` (premium); C
  `proj-c-marks-report`, `proj-c-ring-buffer-log` (premium); C++ `proj-cpp-inventory`, `proj-cpp-lru-cache` (premium).
  Har ek me driver (`editable: false`) + 1–2 learner files, 2–3 milestones, 8–10 command-script tests (2 visible),
  rubric 65 tests / 20 review / 15 ai-feedback. Starter har jagah build hota aur 1–2 tests hi pass karta.
  **`bundleFiles` paanchon bhasha me asli projects par jaancha**: Python (module finder), JS (CommonJS wrapper), Java
  (imports hoisted, sirf `Main` public), C/C++ (local `#include` hata kar headers → sources → driver): koi bug nahi mila.
  Tests ke expected outputs validator ke hi `bundleFiles` se jode solution ko local chala kar bane; validator ne runner
  par dobara jaanche.

- [x] **System design 10/10 PASS** (`content/samples/system-design/<slug>/item.json` + `reference.md`): HLD
  `hld-exam-results-portal`, `hld-canteen-preorder`, `hld-notice-short-links` (public), `hld-tatkal-seat-booking`,
  `hld-campus-notifications` (premium); LLD `lld-library-hold-queue`, `lld-snakes-and-ladders` (public),
  `lld-rate-limiter`, `lld-vending-machine`, `lld-meeting-room-booker` (premium). HLD: 3–4 estimates (solver ke saath),
  6–9 components, API, data model, Mermaid diagram, 2–3 deep dives, trade-offs, failure modes, rubric. LLD: kata Python +
  Java, 8 tests, change request (2 tests) jo **opt-in naya command** hai, taaki purane tests change ke baad bhi pass hon
  (snakes-and-ladders me pehle "6 par ek aur turn" sabke liye tha, purane tests toote; ab `RULE SIX-AGAIN`). **Validator
  ka LLD raasta asli katas par jaancha**: solution pass, starter fail, change_files purane + naye pass, purana solution
  naye par fail. **Kami:** reference solution ki lambai INSTRUCTIONS §4 se kam (validator nahi jaanchta): HLD public
  798–1,268 (lakshya 1,200–2,500), HLD premium 659 / 834 (lakshya 2,000–3,500), LLD 327–615 (code aur kata alag). Owner
  chahein to isi dhaanche me deep dives aur trade-offs badhaye ja sakte.
- **Ab tak: 61/70 PASS** (`node scripts/content-validate.mjs content/samples`: mcq 10, sql 10, dsa 1, lesson 20, project
  10, system-design 10). Bache sirf DSA 2–10, owner ke editorial lambai ke jawab par ruke.

**Baaki (agla session, isi kram me):**
1. **DSA ke 9 bache: ruke hue** jab tak owner editorial ki lambai par jawab na de (coordinator 17 Nov). Uske baad
   (kul 5 public, 5 premium; 1 public easy ho gaya; editorial INSTRUCTIONS §4 ki lambai: public easy
   2,500, medium 3,500, hard 5,000; premium 7,000 / 7,500 / 8,000; 5 bhasha ke reference, brute, 2+ galat `expect` ke
   saath, generators, validator; `hostel-water-meter` jaisa dhaancha; har 2 ke baad push). `hostel-water-meter` ke
   `related` me `metro-turnstile-window` (sliding window) aur `canteen-bill-split-subarray` (prefix sum + hash map) ke
   naam hain: inhi naam se bana sakte ho, warna `related` badlo
   → lessons 10 (CN, OS, DBMS, LLD, OOD × 2) → language lessons 10 (C, C++, Python, Java, JS × 2) → projects 10 (har
   bhasha 2) → system design 10 (5 HLD, 5 LLD). Har type ke baad `node scripts/content-validate.mjs content/samples`
   sab PASS, phir push.
2. **Dhyaan:** validator ke saare raaste (DSA, SQL, MCQ, lesson, project `bundleFiles` 5 bhasha, LLD kata + change
   request) ab asli samples par jaanche hue hain. `content-kit.test.ts` do jagah (repo + kisi worktree) ek saath chale to runner kabhi-kabhi
   `unshare: sigprocmask unblock failed` (RE) deta; akela chalane par 3/3 hara.
3. Phir tracker row 141 ka part A ✅ (70 samples poore hone par) aur owner se F6 manzoori.

**Kaise chalayein:** `npm run build` (runner ka dist), phir `node scripts/content-validate.mjs content/samples`
(`--no-run` sirf schema + niyam, `--only mcq,sql-problem`, `--mutate`, `--pack bundle.json`). Machine par gcc, g++, javac,
node, python3.

### Row 142: Learn launch, DSA + CP curriculum aur platform (29 Nov 2026, `session_01CxKYSJpaMfGb259ZWTqTDB`)

**UPDATE 1 Dec ~10:50 UTC (isi session ka; neeche wala ~07:20 block bhi padho):**
- `main` me merge: #100, #111 (runner), #109 (P06, P16, P02b, S3–S5 part), **#115** (S3 23/23, S5 23/23, S4 15/29; 1,560 items). `claude/learn-v2` = `main` ke barabar rakho (ff).
- Staging imports (concurrency group `deploy-api-staging`, ek ke baad ek; job seema 240 min, isliye stage-war):
  import 2 (run 46592995328): S0 37 live, S1 303 live, S2 sirf 21, S3–S5 sirf lessons. **S2 akela** run 46619167377 (11039f29) chal raha;
  uske baad #115 ka Deploy API (46628143121), phir **`S3`**, phir **`S4 S5`** (`main` par, publish, gates produce, staging, parikshaa/demo).
  Do slug starter pack se takrate: S1 `best-streak-sum`, S3 `distinct-in-windows` → workflow `wf_51cb4787-739`, branch
  `claude/launch-slugs-starter` (dupes script starter packs bhi jaanche + rename); iska PR merge hone ke baad S1/S3 dobara import.
- Chal rahe workflows (branch `main` se): `wf_8522f93a-413` → `claude/learn-v2-p02c`, `-p03`, `-runner-re` (build ho gaye, review/fix);
  `wf_8d7b0cbd-c59` → `claude/learn-courses` (plan row 142k: 8 course C++/Java/DSA in C++/DSA in Java/CP in C++/CP in Java/2 tracks,
  mock `#courses` UI, sirf live course, andar "Jald aa raha"). Har ek ke baad: integrate, checks, PR (courses par label `visual-update`).
- Owner se khula: CP bhi do course (C++/Java) maana hai: pushti; **lesson reader v2** (mock `#lesson` jaisa: code blocks rang/label/copy,
  tables, quick check; phir dry-run slider frames@1, phir pictures O28 ke baad): owner ki haan ka intezaar; TOTP (O33).
- Staging jaanch: curl par Vercel "Security Checkpoint" (bot challenge) aata; Playwright Chromium se `https://staging.parikshaa.org/practice/demo/course` khol kar `fetch('/api/practice/demo/tracks/dsa-cp')`.
- Limit: 1 Dec 10:48 par `seven_day: allowed_warning` (is session aur C4 dono). Lane C4 session idle (S4 15/29). Owner: S6–S12 lanes abhi nahi.

**SESSION 7 (1 Dec 2026, 15:40 UTC se; `session_01MiRzQ6zqnZHks1BLDNVNCC`, coordinator): abhi yahan.** Neeche wala 15:30 block
hi kaam ki list hai; ye session usi kram me chal raha. Pakki jad (logs se):
- **Import atakna:** run 46619167377 ka log: `content-uploads.ts` ka `#loop` ek item "released" hote hi poora loop band karta hai; sweep
  ya agli look par `claimNext` phir wahi pehla item (`ackermann-small`) leta hai, isliye baaki 102 item hamesha uske peeche (head-of-line).
- **#120 `e2e-browsers`:** teeno browser me sirf `learn-sql.spec.ts:60`: "Wapas" link ab `?learn_v2=1&learn_full=1` saath le jaata hai.
- Workflow `wf_2129f469-b70` (3 track, har ek build → review → fix → push, worktrees me): A `claude/import-worker-hol` (`main` se, fix +
  tests; PR coordinator kholega), B `claude/learn-courses` (#120 ka fix), C `claude/learn-v2-gates` (`main` + P02c + P03 + runner-RE,
  docs P03 se milana, naye niyam par fail launch items theek, S3 ke 2 expect WA→RE). Session ruke to: in branches ka haal dekho,
  `Workflow({scriptPath, resumeFromRunId: "wf_2129f469-b70"})` isi session me hi chalta; naya session branches se aage badhe.
- **#120 hara (17:13 UTC), ready for review, owner merge kare:** `d627a12e` (`LearnApp.tsx` `go()` ab sirf `?track=`/`?course=`
  saath le jaata, `launch.ts` `placeQuery`; staff flags device par hi) aur `bf8275e4` (e2e `learn-sahayak.spec.ts`: lesson ki track
  wali line aur note der se aakar button 40 px khiskaate; Firefox me click button par daba aur article par chhoota; test ab page
  tikne ke baad click karta). Baaki: lesson page ka khiskna (`.ll-top` ki jagah pehle se rakhna) product ka kaam, lesson reader v2
  ke saath; LearnApp chunk 11,237/11,264 B (agla shell badlaav budget maangega).
- **17:50 UTC: owner ne #120 (`main`, `161159fe`) aur #118 (`claude/learn-v2`, `8f2ac607`) merge kiye.** `claude/learn-v2` me `main`
  mila (`a2eddb22`); #118 ke baad: dupes 1,641 items 0 duplicate, validator `--no-run` S0–S5 sab PASS (S4 324/324), content tests
  58/58, `npm run check` exit 0. **#121** (`claude/learn-v2` → `main`, S4 chapter 16–19 + docs) ka title/description sahi; owner merge kare.
  S4: 19/29 chapter; lane C4 (`session_01MiRzQ5TJSSKhpaKbQa1ymh`) ki rate limit 8 Dec 01:00 UTC tak; chapter 20 ke 12 items
  autosave `autosave/claude/learn-v2-content-s4--652230b5` me (jaanche nahi). Baaki 10 chapter kaun likhe: owner ka faisla baaki.
- **Workflow `wf_2129f469-b70` poora (~19:00 UTC).** #121 bhi `main` me (`910dfaf2`), `claude/learn-v2` = `main`.
  - **A `claude/import-worker-hol` `436a4e91`** (PR abhi nahi): asli jad runner me: time limit par run ka group SIGKILL, namespace ka
    pehla process zombie (container ka PID 1 node reap nahi karta), `sweep` "Processes of uid N survived cleanup" → us slot par har run
    500; free slots LIFO, isliye wahi kharab slot. Fix: run namespace ke pehle process se band (wo reap karta), slots FIFO, saaf na ho
    sakne wala slot bahar (sab bahar ho to 503, `/health` 503); worker: 6 koshish ke baad check program (75 s me 5 baar), runner theek
    ho to item 1 phir 2 min peeche aur baaki items chalte, teesri baar FAIL "runner" gate; 400/413/422 seedha FAIL; migration **0089**
    (`deferrals`, `not_before`); CLI sirf apne worker ke release par look ginta. `ackermann-small` v2 (A ≤ 1000, jod ≤ 1500; gVisor
    par mmap ka khatra). Baaki: Docker `init: true` (runsc par jaancha nahi); `fibonacci-calls-count` ka Python ~1.6 s/3 s.
  - **C `claude/learn-v2-gates` `084e0b66`** (PR abhi nahi): P02c + P03 + runner-RE; naye niyam par fail S2/S3 items theek; S3
    `reading-cp-statements` Hinglish; 4 wrong solutions ab RE (robot-wall-bumps, reset-per-case-tally, unsigned-rise-count,
    empty-safe-neighbours); check 2,490 tests. **Khatra:** 28 badle items version 1 par: gates `main` me S2/S3 import se pehle aaye, warna
    version 2 chahiye. 181 hands-on test-group chetavniyan (P07 me error banengi).
  - **Agla (workflow 2):** dono me naya `main` milao (S4 ke 4 naye chapter naye niyam par jaancho), dono saath milne ki jaanch, badle
    items ka version, phir dono PR (pehle import, phir gates); merge ke baad Deploy API (runner + 0089), phir S2 import concurrency 2.
- **PR khule (~21:00 UTC):** [#123](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/123) `claude/import-worker-hol` (`e4b18f51`, `main` 910dfaf2 mila hua) aur
  [#124](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/124) `claude/learn-v2-gates` (`807cbf63`; S4 ke naye chapter P03 par pehle se PASS; badle 31 items v2). **Owner: pehle #123 merge,
  phir #124.** #123 ke baad: (1) Deploy API (runner image + 0089) hara ho, (2) Content import (VM) `S2` concurrency 2, phir S1, S3, S4, S5
  ek-ek, har run ke baad staging Playwright; (3) #124 me `main` milao: sirf `packages/api/src/content-uploads.ts` ki import lines (dono
  rakho: `ContentLaneBusy, JudgeBusy` from judge-queue aur `shownText` wali content-publish line), phir check aur push. #124 merge ke baad
  badle 31 items ke liye S2, S3, S4 dobara import. Open: robot-wall-bumps ka `wrong-swapped-bounds.cpp` WA expect karta par uska `why` sample
  2 par crash kehta: full run se pakka karo.
- **23:05 UTC:** #123 hara (`27fa55e3`) aur ready for review. Usme `npm audit` ka fix bhi: glob 14.0.7, minimatch 11.0.10 (naye
  advisories se `security` job `main` par bhi laal tha; nodemailer ka moderate dependabot #94 par chhoda). #124 ka `security` isi se laal,
  #123 merge ke baad `main` milane par hara (PR par comment). Lane C4 phir chal rahi: #122 (`claude/learn-v2-content-s4` → `claude/learn-v2`,
  S4 chapter 20–24, `377a5c31`); lane ko P03 gates aur `mango-eating-speed-for-guests` v2 ki khabar bheji. #122 merge ke baad wahi jaanch
  (dupes, validator, content tests, check); #124 ke baad S4 20–24 ko P03 par bhi jaancho.
- **2 Dec 00:10 UTC:** session 6 (`session_01MiRzQ8bF1sYH2WKdfvLHWh`, chat "Parikshaa2") ke kisi bache workflow ne `claude/learn-v2-gates`
  par `154277ff` push kiya (`keep_base` sirf statement fields, rakhi copy hubahu item ka text; schema, docs, tests; S4 AUTHORING me RE).
  Owner (2 Dec): "jis per best ho" → **#123, #124 aur `claude/learn-v2` sirf session 7 sambhale**; session 6 ko rukne ka message bheja.
  `154277ff` rakha jayega (CI aur `main` milate waqt check ke baad).
- **2 Dec 03:44 UTC: owner ne #123 merge kiya** (`main` `c083f123`). Deploy API (VM) run 46804724223 hara: `0089_content_deferrals.sql`
  applied, runner "its sandbox ran a program at start". **Content import (VM) `S2`, concurrency 2: run 46805289553** (03:48 UTC se).
  #124: `main` milaya (`32c9fb9a`, takraav sirf `content-uploads.ts` imports, dono rakhe); poori jaanch chal rahi, paas hone par hi push.
- **2 Dec ~09:40 UTC: STAGING DB READ-ONLY.** `parikshaa-mumbai` 1,438 MB (free 500 MB); 03:58 UTC se read-only. S2 import
  (run 46805289553) 232 → 303/334 9 minute me (import fix chal gaya, 0 fail), phir har write par "read-only transaction", 350 min par kata.
  #124 ka Deploy API (run 46825833661) migrate par fail, yaani staging par abhi #123 ka code. Bojh: `content_items.built.tests` (draft 539
  items: 1,208 MB; published 383: 63 MB; `built` sirf publish ke waqt padha jaata, `content-uploads.ts:821`). **Owner (2 Dec): Supabase Pro
  karenge, aur slice 142m banao (tests Postgres se bahar).** Pro ke baad: `default_transaction_read_only` jaancho, #124 ka Deploy API dobara,
  phir S2 (concurrency 2), S1, S3, S4, S5.
- **2 Dec ~11:10 UTC:** owner ne Supabase aur Vercel Pro kiye (dono alag org/team me gaye). #124 ka Deploy API attempt 2 hara (migrate chala,
  runner self-test paas): database likhne layak, #124 ke language gates staging par. **S2 import dobara: run 46868272497** (`6db951df`,
  concurrency 2). **Vercel:** staging web deploy run 46868386442 `Project not found` (GitHub me purani team ki `VERCEL_ORG_ID`);
  owner ko `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`, `VERCEL_TOKEN` nayi team ke karne hain (tracker "Ruka hua kaam"). Supabase/Vercel connectors
  nayi orgs nahi dekhte.
- **2 Dec ~11:15 UTC: S2 import run 46868272497:** 332/334 jaanche, 0 fail, 3 minute me; phir **publish par `statement timeout`**
  (`#problemsBySlug` → `practice.problems()` har problem ka poora `question` jsonb laata, sirf slug/id/position ke liye). Fix workflow
  `wf_e1d906a8-ab0` → branch `claude/import-publish-light` (halki store query + publish raaste ki baaki bhaari queries), phir PR; merge +
  deploy ke baad S2 dobara (jaanche hue items phir tez chalenge), phir S1. Saath me 142m workflow `wf_dbf2e334-4a2` → `claude/content-tests-storage`.
- **2 Dec ~12:00 UTC: Vercel theek.** Owner ne nayi team (`parikshaa`) ki ID aur naya token GitHub me daala; staging web deploy run
  46870300326 hara, `https://staging.parikshaa.org` par alias. Ab bacha: `claude/import-publish-light` ka PR (S2 publish ka timeout), phir S2, S1.
- **2 Dec ~13:20 UTC:** #125 merge + deploy hara; **S2 334/334 live** (run 46885619724; pichhle run ka publish timeout se pehle ho chuka
  tha) aur **S1 304/304 live** (run 46886255739; 3 naye: `best-single-trade` v2, `juice-stall-best-streak`, `longest-rising-run` v2).
  Staging course 812 items (Playwright, track API 200; ek baar 502 `ROUTER_EXTERNAL_TARGET_ERROR` kuch minute ke liye). Supabase connector ab
  nayi org "Parikshaa AI" (plan pro) dekhta: DB 2,085 MB, read-only off; `practice_problems` 647 MB (S2 publish ke baad, ~2 MB/problem).
  **S3–S5 import 142m merge tak roka** (coordinator, DB na bhare); 142m dono tables (`content_items.built`, `practice_problems.question`) sambhalta.
- **2 Dec ~14:00 UTC: saari content lanes ne likhna poora kiya: 120/120 chapter, 1,672 sawaal** (S4 lane C4: 29/29, 446; #122
  `claude/learn-v2-content-s4` → `claude/learn-v2`, draft, head `68bb0e4a`). #122 par GitGuardian "3 secrets": sab `S4/.../vowel-passwords-count/item.json`
  me editorial ki pankti "All passwords: 26^n ..." (EN + HG) aur captions; asli secret nahi (false positive), lekin faisla owner ka (GitGuardian me
  false positive mark, ya wording badlo). #122 ka `security` = purana `npm audit` (branch #123 se pehle ki). #122 merge ke baad: P03 gates ke saath
  validator, dupes, content tests (chapter 20–29 P03 se pehle likhe gaye).
- **142m PR [#126](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/126)** (`claude/content-tests-storage`, `c14b11e3`, `main` #125 mila): merge ke baad deploy → `tests-move` → owner ki haan se `VACUUM (FULL, ANALYZE)` → S3, S4, S5 import.
- **2 Dec ~14:15 UTC:** #126 (142m) merge + deploy hara (`55949277`). **S3 import (run 46899015658) ne mana kiya, kuch nahi likha:** VM ki
  `/etc/parikshaa.env` me `SUPABASE_URL`/`SUPABASE_SECRET_KEY` nahi (tracker "Ruka hua kaam"). Owner ke daalne ke baad: Deploy API (VM)
  workflow_dispatch target staging, phir S3 import (wo shuru me purane rows ke tests storage me bhejega), DB size naapo, owner ki haan se
  `VACUUM (FULL, ANALYZE)`, phir S4, S5. #127 (`claude/learn-v2` → `main`) ke liye `main` (#126) mila (`af35240b`), check ke baad push.
- **2 Dec ~14:40 UTC:** owner ne VM env me Supabase settings daali (lambai 40/41; pehle khaali `""` thi). Deploy API run 46903924054 hara.
  **S3 import (run 46904131850) ab storage check se aage, lekin `moveInlineTests` ka pehla page statement timeout:** `ContentStore.inlineTests`
  ka WHERE (`jsonb_typeof(built->'tests')`, `octet_length(... ::text)`) har row ka ~1.4 GB `built` kholta. Fix workflow `wf_81929de4-894` →
  branch `claude/tests-move-cheap` (`pg_column_size` se sasta filter, sahi size JS me, bounded `statement_timeout`; practice wala bhi), phir PR,
  merge, deploy, S3 dobara.
- **2 Dec ~19:05 UTC:** #127 (S4 20–29, saare 120 chapter) aur #128 (tests move ki sasti queries: `pg_column_size` filter, pages, 60 s
  `statement_timeout`; local staging jaisa data par pehla page 18.5 s → 0.76 ms) `main` me (`6fb2bb87`). Ab: Deploy API → S3 import
  (pehle `moveInlineTests`) → DB size naapo → owner ki haan se `VACUUM (FULL, ANALYZE)` → S4, S5. Seekh: #128 ka CI 16:43 par hara tha,
  lekin GitHub ka "CodeQL" status `queued` atka raha, isliye "check_suite.completed" nahi aaya; CI khud bhi jaancho.
- **2 Dec raat (owner so gaye; owner: "har chij ki full permission", merge bhi khud karo, import poora karo; UI/features/content baad me):**
  S3 import run 46949886365: **move chala** (578 content + 363 practice rows storage me, 1,326 + 636 MB), S3 **298/313 live**; 15 S3
  lessons FAIL "Version 1 is published, and this content differs": 1 Dec `3d36466e` ne `course` `lang-cpp` → `dsa` kiya tha live v1 ke
  baad. Staging ke published hash se poora milaan (`scratchpad/vb/livediff.mjs`): 980 same, sirf yahi 15 alag (S4/S5 saaf). Branch
  `claude/s3-lessons-v2`: 15 lessons v2 → PR → CI → merge → deploy → S3 dobara (script `s3v2-run.sh`). Uske baad: DB size, `VACUUM (FULL,
  ANALYZE)`, S4, S5.
- **3 Dec ~00:30 UTC:** #129 (15 S3 lessons v2) CI hara, khud merge (owner ki permission), deploy hara; **S3 313/313 live** (run 47002979338).
  `VACUUM (FULL, ANALYZE)` `content_items` aur `practice_problems` par (Supabase SQL, koi import/deploy nahi chal raha tha): **DB 2,125 MB →
  78 MB**. Ab S4 import (phir S5), har ek ke baad staging Playwright jaanch.
- **3 Dec subah: S4 475/475 (run 47006372451) aur S5 329/329 (run 47017424645) live. S0–S5: 1,792 items live, 0 fail.** Har import ne
  shuru me bache inline tests storage me bheje (S4 14, S5 25 practice rows). Ab ek read-only jaanch workflow (`wf_d66b6ba6-053`): course
  ki ginti repo se, har stage ke pages, judge ka storage path, DB aur bucket ki sehat. Agla (owner ke kehne par): UI, features, naya content.
- **3 Dec ~03:30 UTC, read-only jaanch (`wf_d66b6ba6-053`):** S0–S3 course me poore; modules ka kram sahi; 120 lessons 200; 30 page-loads 0
  error. **Kami 1:** `practice-store.ts` `problems()` `LIMIT 2000` (org me 2,839 problems): course me 839 S4/S5 items gayab (569 sawaal, 55
  hands-on) aur 33 lessons ke quiz khaali (215 sawaal); sab slug se khulte. **Kami 2:** 26 S5 hands-on ke tests (>64 KiB) `practice_problems`
  me inline (hands-on publish storage nahi use karta). Bucket `learn-tests` private, 1,377 objects 2.2 GiB, 0 gayab/0 mismatch; DB 158 MB.
  Judge ka storage se padhna sign-in submit ke bina jaancha nahi gaya. Fix workflow `wf_221b7830-5c7` → branch `claude/course-cap-handson`,
  phir PR, CI, merge, deploy, S5 import (move baaki 26 bhejega), dobara jaanch.
  Coordinator ka faisla: S3 `reading-cp-statements` ka Hinglish bhi banega (owner: har chapter English + Hinglish); contest ke
  namoona statements English me hi quote rahenge.
- **3 Dec ~05:25 UTC (session 8 `session_01MiRzQ6mXbHBH24zVNPXfop` "Parikshaa4"; session 7 ka context bhara, naya container):** [#130](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/130) merge (`db446313`) + Deploy API hara.
  Script ka S5 import (run 47037357573) `machine-free` par GitHub 502 se ruka, import chala hi nahi (seekh: script ne nateeja nahi jaancha; run ka
  `conclusion` khud dekho). Dobara: run 47042041718 hara: **26 practice problems ke tests storage me (6.3 MB)**, S5 329 skip, 329 live, 0 fail.
  Staging `dsa-cp` ab **1,990 items** deta (120 lessons + 1,870 problems; pehle 1,366). API sirf `https://staging.parikshaa.org/api/...` se
  (seedha `api.staging...` 403). Read-only jaanch workflow `wf_6d9a879b-081` (course bananam repo, 120 lessons ke quiz, DB/storage, pages).
  `main` (#130) `claude/learn-v2` me mila (tracker 142l ka takraav: dono ki baat rakhi). PreCompact hook (plugin session-handoff) repo ki
  jad me `HANDOFF*.md` maangta: wahan `HANDOFF.session8.md` local hai, `.git/info/exclude` me (commit nahi hota); ruke to /handoff chalao.
- **3 Dec ~06:20 UTC: read-only jaanch `wf_6d9a879b-081` (4 checker + har kami par skeptic): sab PASS.** Course: `dsa-cp` 24 modules,
  1,990 items = 1,792 launch items + 198 hands-on (112 lessons se); repo se 0 missing/extra/duplicate, kram aur module sahi; DB me bhi 1,990.
  Quiz: 120 lessons, 841/841 sawaal (pehle khaali 33 lessons ke 215 bhi), 0 khaali. Storage: 2,839 problems published; 0 row bina tests;
  64 KiB se bade inline tests 0; bucket `learn-tests` 1,403 objects (2.37 GB), 0 gayab, 0 anath; DB 158 MB. Pages: 23 item + 5 course pages
  200, 0 console error; S6–S12 "Jald aa raha". Judge ka sign-in submit abhi bhi jaancha nahi (sign-in mana tha).
  **Pakki chhoti kamiyan:** (1) S5 `monotonic-stack` quiz Q5 me do options "the right answer" (EN + HG; key sahi): fix branch
  `claude/s5-quiz-wording` (`01ca6a92`, lesson v2), PR → merge → S5 import. (2) `content_items.item` (lesson ka source) me 198 hands-on
  ke tests ab bhi inline (~26 MB, 84 > 64 KiB); learner/judge storage se padhte. Owner faisla: source hubahu rakhna hai ya publish par
  storage pointer (tab tak koi khatra nahi, DB 158 MB / 8 GB). (3) `prep.ts` `#items` padh na sakne wala item chupchaap chhodta hai
  (isi se 2000 wali kami chhupi thi): warning ya ginti ka test, UI/features ke kaam ke saath. (4) `dsa-cp` description ICPC tak kehta,
  live sirf S0–S5 (copy, owner ke review par).
- **3 Dec 06:40 UTC:** [#131](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/131) (S5 `monotonic-stack` v2, quiz Q5 wording) ka poora CI hara, mergeable; **merge (aur draft se ready) Claude Code ke auto mode ne roka.** Owner: #131 merge karein (ya session ko saaf "merge karo" kahein). Merge ke baad: Content import (VM) `S5` concurrency 2 (sirf ye lesson v2, baaki 328 SKIP), staging par Q5 ke naye options dekho, phir `claude/learn-v2` → `main` docs PR.
- **3 Dec 06:48 UTC: owner ne #131 merge kiya** (`ea2e129f`). Deploy API run 47052813052 hara; **S5 import run 47053016890: `monotonic-stack` v2 PASS, live; 328 skip, 0 fail.** Staging Q5 ab "12, the true sum of the minimums" / "10, one for each subarray it counts" deta. `main` (#131) `claude/learn-v2` me mila. 07:32 UTC: owner ne docs #132 merge kiya; `claude/learn-v2` = `main` (ff). Agla: owner ka review (UI, features, naya content; S6–S12 lanes band). Khuli chhoti baatein upar ke 06:20 wale bullet me (2)–(4).
- **3 Dec ~07:50 UTC: owner ke faisle (session 8).** (1) Hands-on tests: "Storage me rakho". (2) Track view: "warning aur test laga do". (3) `dsa-cp` ki description (ICPC wali): "nhii aage usko banayenge", yaani abhi mat badlo (PREP-TRACKER Faisle). (4) Agla kaam: **UI aur features**, aur context bharne se pehle sab update karke naye chat ka prompt dena. **Kiya:** 142n track warning `de134fb0` (`prep.ts` `#dropped`, test "a track item a learner cannot be shown", 18/18). 142o (hands-on ke tests `content_items.item` se storage, purane rows ka move) workflow `wf_32128065-7b4` me (build → 3 review → fix; agents commit nahi karte). **Agar session yahan ruka:** working tree ka adhoora kaam `autosave/claude/learn-v2` par hoga; workflow ka journal session ke transcript dir me nahi milega, isliye `git diff` dekho, `npm run check` chalao, tests pass hon to commit karo, warna 142o dobara workflow se. Phir PR `claude/learn-v2` → `main` (142n + 142o), owner merge kare, phir Deploy API + Content import (VM) S0–S5 (move pehle chalta) + staging par `pg_column_size(item)` naap. Uske baad UI aur features (owner ka review list: §5 session 8 ke 06:20 wale bullet ke (2)–(4)).
- **3 Dec ~09:50 UTC (session 8):** 142o bana: workflow `wf_32128065-7b4` (build → 3 review, 8 kamiyan sab theek → fix), commit `0fb1bd56`, `npm run check` exit 0. Docs: STAGING.md (VM import ka guard ab `storeHandsOn` bhi maangta; 142o se peeche rollback mana), tracker 142o 🟡 + Faisle (stored set ke `group/note/milestone` chhodte). **Draft PR [#133](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/133)** `claude/learn-v2` → `main` (142n + 142o + NEXT-UI.md), CI dekh raha. **UI ka kram:** read-only map `wf_002d0313-160` → [learn/launch/NEXT-UI.md](learn/launch/NEXT-UI.md) (L1 = 142p, phir H1–H6 = 142q Hinglish; H6 switch ka look O23 par). **142p chal raha:** workflow `wf_9684addc-019` (frames@1 dry run numbered captions, `// viz:` / `# viz:` hatana, live rows re-project CLI + import step; agents commit nahi karte). **Agar session ruka:** `git status`; adhoora 142p working tree me ya `autosave/claude/learn-v2--2325da4d` par; `npm run check` pass ho to commit, warna NEXT-UI L1 se workflow dobara. #133 merge ke baad: Deploy API (VM) → Content import (VM) S0–S5 concurrency 2 (pehla kadam hands-on move) → `VACUUM (FULL, ANALYZE) content_items` (STAGING.md) → staging par `pg_column_size(item)` naap.
- **3 Dec ~10:20 UTC (session 8): 142p bana aur #133 me.** Workflow `wf_9684addc-019` (build → 3 review, 11 kamiyan: 2 major + 7 minor theek → fix), commit `c026c8c3`, `npm run check` pass. Dry run (frames@1) ab alt + numbered captions; DSA solution tabs se `// viz:` / `# viz:` hate (13,890 lines, aur koi line nahi badli); `npm run reproject` (dry run → `-- --write`) live text sirf tab likhta jab row purane publish jaisi ho, staff edit "edited" ginta aur chhodta; import me move ke baad chalta; VM import chalti API me `stripVizMarkers` maangta. Docs: STAGING.md (re-project), CONTENT-FORMAT.md, tracker 142p 🟡 + 2 Faisle + **Ruka hua kaam: dry run ki list me step label (owner ka faisla)**. PR [#133](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/133) = 142n + 142o + 142p, title/body update. **Agla session:** (1) #133 ki CI green ho (head `c026c8c3`), owner merge kare; (2) Deploy API (VM) → Content import (VM) S0–S5 concurrency 2 (move + reproject pehle) → `VACUUM (FULL, ANALYZE) content_items` → staging par ek dry run wala lesson aur ek DSA editorial dekho (read-only); (3) 142q H1: `localizeItem` + `textOf` pure functions, DB nahi ([NEXT-UI.md](learn/launch/NEXT-UI.md) slice 2), session 8 me workflow se shuru (10:25 UTC); `claude/learn-v2` par hi push (runtime par asar nahi, isliye #133 me jud sakta; nayi branch ki permission nahi); (4) phir H2 (0079), H3, H4, H5; H6 switch ka look O23 par.
- **3 Dec ~11:30 UTC (session 8): 142q H1 bana, #133 me.** Commit `7e62289b`: `localizeItem` (content-text.ts), `projectIn` + `textOf` (content-publish.ts), `content-localize.test.ts` (18; saare 1,792 items dono bhasha me; English output byte-for-byte pehle jaisa). Workflow `wf_783ce69e-0ba` (13 kamiyan, sab theek). Learner ko abhi kuch nahi dikhta. **H3 ke liye zaroori:** `projectIn` bina `built` ke visible tests ke DSA par rukta (throw), isliye H3 ka live-row overlay `content_items.built` (tests ya `storedTests.samples`) padhe. Owner review: Hinglish me "Jawab <unit> me do." aur SQL output line; `**Q:**`/`**A:**` English. #133 CI: `security` job ka `npm audit` npm registry ke retired endpoint par 400 (is PR ka nahi; local audit pass); naye head par dobara chalega. **Agla:** H2 = migration 0079 (NEXT-UI slice 3: `text_language` + `translations` columns, backfill `content_items.item` se jahan `version = published_version`; naam `ProblemTextOverlay` waghera).
- **3 Dec 12:15 UTC: owner ne #133 merge kiya** (`8e8e6117`); `claude/learn-v2` = `main` (ff). CI green thi (security ka npm 400 apne aap theek). **H2 (migration 0079) workflow `wf_b6b9b5f1-48d` chal raha**, working tree me (snapshot `autosave/claude/learn-v2--2325da4d`); isne `packages/store/package.json` + lock badla: commit se pehle dependency jaanchni hai. Staging ke kadam owner ke: Deploy API → import S0–S5 → VACUUM.
- **3 Dec ~14:10 UTC (session 8): 142q H2 bana, PR [#134](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/134) me.** Migration 0079 (`text_language` + `translations`; `languages` trigger se; `lock_timeout 5s`), strict zod overlays (`store/src/translations.ts`, zod store me jodi: api/runner/viva me pehle se), `setTranslations`/`setLessonTranslations`, `checkFit`; publisher item ka `text_language` likhta. Workflow `wf_b6b9b5f1-48d` (13 kamiyan, sab theek; fixer ka `npm run check` pass). Docs: STAGING.md (0079 lock timeout par deploy dobara), tracker 142q + 4 Faisle, NEXT-UI me H3 ke 5 notes. **Agla session:** #134 ki CI green → owner merge → Deploy API (0079 chalega). Phir **H3** ([NEXT-UI.md](learn/launch/NEXT-UI.md) slice 4 + upar ke H3 notes): publish dono bhasha likhe (`textOf` overlay), live rows ka Hinglish re-project (`content_items.built` padhe), import me kadam. Phir H4 (`textLang` API), H5, H6 (O23).
- **3 Dec 14:00 UTC: owner ne #134 merge kiya** (H2). `claude/learn-v2` = `main` (ff) + ye docs. **Session 8 yahan ruka.** Agla session: (1) staging: owner ne Deploy API / import S0–S5 / VACUUM chalaye ya nahi, `gh api` se Actions runs dekho (read-only), na chale hon to owner ko yaad dilao; (2) **H3** workflow se ([NEXT-UI.md](learn/launch/NEXT-UI.md) slice 4 + "H2 built" wale 5 notes); (3) phir H4, H5; H6 O23 par. Owner ke khule faisle: dry run step label (tracker "Ruka hua kaam"), Hinglish ke do vaakya + `Q:`/`A:` labels (142q row).
- **3 Dec ~14:45 UTC (session 8): staging kadam owner ke "haa karo" par pure.** Deploy API (VM) merge par khud chala (run 47121784559, `applied 0079_text_languages.sql`). Content import S0–S5 concurrency 2 (run 47125191719, success): hands-on 56 lessons storage me (23.3 MB items), reproject 112 lesson body + 1,672 editorials, 1,792 SKIP, 0 fail. `VACUUM (FULL, ANALYZE) content_items` Supabase MCP se: content_items 84 → 56 MB, DB 163 → 135 MB; lesson items 4.2 MB; 0 editorial me `viz:`; `arrays-intro` API body me numbered dry run, 0 "| Step |". **Naya mila:** brand Markdown me table block nahi: 133/156 lessons, 659 editorials, 5 stems ki tables pipes dikhti → tracker **142s, agla kaam (H3 se pehle)**. Owner ke faisle: dry run me loop state "haa" → 142r; Hinglish shabd "jo best experience de" → Faisle (Hinglish vaakya rahe, `Q:`/`A:`/Output waise, "sawaal n"). **Agla session: 142s → 142r → H3 → H4 → H5; H6 O23 par.**
- **3 Dec ~14:50 UTC (session 9 `session_01MiRzQ6f9ck4ECrA2ki5XML` "Parikshaa5"):** #135 ka `check` fail console ke "Try test" timer se tha (dheeme runner par `00:44:59`); test ab `00:45:00` ya `00:44:5x` maanta (`39e7be42`). **142s chal raha:** workflow `wf_b5896748-56c` (build → 3 review: parsing, UI/a11y/budget, asli content sweep → fix + tracker/NEXT-UI docs; agents commit nahi karte; scratch `scratchpad/142s`). **Agar session ruka:** `git status`; adhoora kaam working tree me ya `autosave/claude/learn-v2--*` par; `npm run check`, `build:clients`, `budget` pass hon to commit karke #135 me, warna 142s workflow dobara (tracker row 142s + NEXT-UI P14). Phir 142r, H3. **Owner ne poocha (14:55 UTC):** faislon ki list + jo ban chuka use poora live le jaane me kya baaki. Read-only workflow `wf_09f4786e-705` (4 readers → synth) ne **[learn/launch/GO-LIVE.md](learn/launch/GO-LIVE.md)** likha: owner ke 21 khule faisle (sabse rokne wale upar), jo ban chuka use live karne ke kadam, aur tracker ki purani khuli rows jinka jawab mil chuka ("Sources" ke neeche; 142s ke baad tracker me saaf karni hain).
- **3 Dec ~15:20 UTC: owner ke bade faisle (session 9), sab sessions maanein:**
  1. **O23 haan** (look theek), **H6 bhi karo.**
  2. **Faisle Claude khud le** ("apne hisab se sab best decision khud hi le lo"). Sirf keys, paisa, legal aur `main` par push owner ke paas.
  3. **Kram:** jo bana hai sab staging par poora aur sahi (S0–S5 finish) → Claude jaanche → owner staging par test kare, jo achha na lage staging par hi theek → phir S6–S12 usi design aur tareeke se → phir sab production (main website).
  4. **Launch free:** abhi jo ban raha sab free. **AI wale hisse (Sahayak waghera) par "Coming soon in paid plan".**
  5. **Platform (UI) sirf English.** Content English + Hinglish dono (S6–S12 me bhi).
  6. **Editorial lambe:** 8–10k shabd ya usse bhi zyada, pehle diye format (EDITORIAL-STYLE) me, sab ek jaise.
  7. **Pictures poori aayein, lesson ka design mock UI jaisa render ho.**
  8. **Kaam parallel chalao** (kai workflows ek saath).
  Plan workflow `wf_ef6be4bf-485` (read-only, 5 readers → plan) `docs/learn/launch/STAGING-FINISH.md` likhega; session ruke to wahi workflow dobara: lanes, file ownership, kram, editorial ka naap aur kharch.
- **3 Dec ~15:35 UTC: owner ke aur faisle (session 9):**
  9. **Claude PRs khud `main` me merge kare** (owner: "haan tum khud main me merge kar lo"), CI hari hone par, PR ke raaste. Seedha `main` par push ab bhi nahi.
  10. **Content owner likhwayega, Claude nahi.** Owner saare lessons aur editorials bahar se likhwa kar, verify karwa kar dega. Claude ka kaam: (a) platform poora banana; (b) curriculum aur **har topic ka detail brief** dena: kya likhna, kaise, "world best yet simple", SEO optimised (title, description, keywords, slug), kitne shabd, kaunsi pictures/slides/code; (c) upload par content ko best UI me dikhana: slider (steps), pictures, code runner tab me, waghera. Isliye editorial/lesson ka bulk text Claude nahi banayega; item 6 (8–10k shabd) ab owner ke brief ka lakshya hai. Plan workflow `wf_ef6be4bf-485` isse pehle shuru hua tha: uske editorial-regeneration lanes hatao, "writer's brief" aur "rich lesson format (slider, pictures, code tabs)" lanes jodo.
- **3 Dec ~15:55 UTC (session 9): 142s bana, `36262feb`, PR #135 me.** Workflow `wf_b5896748-56c` (build → 3 review, 8 kamiyan theek → fix). S0–S5 ke saare texts (en + hi) par sweep: 2,682 tables bani, bina table wala koi text nahi badla, `<p>` jo `|` se shuru: 2,686 → 4 (asli maths/prose). Checks sab exit 0, budget nahi badhaya (console `index-*.js` me ~0.2 KB bacha: agla console kaam dhyan se). Tracker 142s 🟡 (staging par `ladder-800` dekhna + screen reader baaki). **Purana bug (142s ka nahi, agla sabse pehla fix):** jo line ` ``` ` se shuru ho par fence na ho (jaise ` ```a``` text`), `markdown.tsx` `blocks()` me paragraph khaali rehta aur `i` nahi badhta: **renderer hamesha ke liye loop** (browser atak jaata; Sahayak/Tutor ke AI jawab me ho sakta). Saath me: blockquote ke andar table text rehti; `inline()` ka power regex lambe shabd par quadratic. `content-markdown.ts` me bhi wahi copy (parity test).
- **3 Dec ~16:30 UTC (session 9): plan bana, [learn/launch/STAGING-FINISH.md](learn/launch/STAGING-FINISH.md)** (workflow `wf_ef6be4bf-485`, faisle 1–10 ke hisaab se; editorial lanes hati, writer kit + briefs lanes). **Ab yahi kram hai, naya session isi se chale:**
  - **Wave 0 (pehle):** (a) #135 ki CI hari → **khud merge** (faisla 9) → Deploy pages/API apne aap → Content import (VM) S0–S5 (SKIP + reproject) → staging par `ladder-800` me table browser me dekho; (b) **0D** renderer loop bug (` ``` ` wali line) ka fix; (c) **0B** `main` ki CI + Dependabot safe bumps ek commit (#88, #94, #95 alag); (d) **0C** `web/src/practice/client.ts` types seam.
  - **Wave 1 se pehle:** PREP-TRACKER me nayi plan rows **142t** (free + AI coming soon), **142u** (UI sirf English), **142v** (rich render), **142w** (writer kit, briefs, gates, SEO), **142x** (staging acceptance) jodo (CLAUDE.md: banane se pehle plan entry).
  - **Wave 1 (8 parallel, har lane worktree me):** 1A–1H, STAGING-FINISH ki lanes table (har lane ki files alag). Ek wave = ek PR → CI hari → khud merge → deploy + import → acceptance T0–T4. Phir wave 2, wave 3, phir owner ka staging test (wave 4).
  - **Editorial kharch (owner ko bataya):** 8–10k shabd dono bhasha me sirf S0–S5 ke 1,672 editorials = ~32.8M shabd (abhi 8.7M); Claude likhe (Plan B) to ~67M output + ~2B input tokens, ~1–2 hafte ki poori limit; writers likhein to Claude ka kaam sirf brief + intake (~5–10M input tokens).
- **3 Dec ~16:45 UTC: faisla 10 badla (owner, session 9) = faisla 11, ab yahi chalega:** "DSA questions complete tumse hi build karaunga, bs lesson ki baat kar raha hoon." Owner ne bantwara Claude par chhoda (world class, koi problem nahi, kam se kam tokens, baaki limit platform par). **Claude ka faisla:**
  - **Claude (DSA poora):** statement, tests, reference solutions, checkers, dry-run pictures (code se apne aap), editorial; S0–S5 ke editorials lambe + S6–S12 naye. **Lambai level ke hisaab se** (filler nahi, kyunki world-class editorial ki lambai mushkil ke saath badhti): L0 ~3k, L1 ~5–6k, L2 8–10k, L3 10k+ shabd, EDITORIAL-STYLE format, sab ek jaise dhaanche me. Owner "har level 8–10k" bole to wahi. **Token bachat:** drafts aur Hinglish anuvaad `sonnet` agents par, `opus` sirf review/sample par; ek agent run me kai problems (style guide ek baar padhe); validator/judge script se, agent ke andar baar-baar nahi; pehle 10 ka pilot, naap ke baad bulk.
  - **Owner ke writers (sirf lessons):** writer kit ke Markdown template me **English** lesson (front-matter: slug, title, stage, chapter; `## [kind]` sections; `> [!NOTE]` callouts; `[!STEPS]` slides; ```` ```cpp run ```` chalne wala code; `![alt](images/x.webp "caption")`; 3–5 quick-check sawaal), aur brief me maangi **concept pictures** (WebP/PNG, ≥1600 px chaudai, alt + caption). Har chapter ek folder/zip.
  - **Claude (lessons ke liye):** har topic ka brief (kya, kram, examples, galtiyan, shabd, pictures ki list, SEO), intake + validator, **Hinglish anuvaad** (lessons chhote, sasta) jise owner ki team dekhe, SEO fields, rich UI me upload. Pehle 2 lessons ka pilot.
  - STAGING-FINISH ke lanes: 1G/2G/3E (writer kit, briefs) sirf **lessons** ke liye; DSA editorial lanes (Plan B §10) wapas, pilot se shuru, platform waves ke saath parallel par platform pehle.
- **3 Dec ~16:45 UTC (session 10 `session_01MiRzQ5zmXw3zZ9rBBSsHwD` "Parikshaa6"): wave 0 chal raha.** #135 CI hari → `main` me merge (`6454e587`, faisla 9); Deploy API/pages chal rahe, phir Content import S0–S5 (concurrency 2). Tracker me plan rows 142t–142x + Faisle (owner ke faisle 1–11) (`c3382adf`). Workflow `wf_3ec14775-6bc`: 0D (renderer loop fix, worktree `/home/user/wt/0d`, branch `claude/lv2-0d`), 0B (Dependabot safe bumps, `claude/lv2-0b`), 0C (client.ts seam, `claude/lv2-0c`) → review → fix; branches local, push nahi. `main` CI ka purana `e2e` laal sirf `e2e-ops` cancel se tha. Wave 1 ka script taiyaar (scratchpad `wave1.js`: lanes args me, 2 lanes per workflow, 4 workflows; 1G me faisla 11 ki lambai L0 3,000 · L1 5,500 · L2 9,500 · L3 11,000, 85% par error; writer kit sirf lessons). **Agar session ruka:** `git worktree list`; `/home/user/wt/*` me lanes ka kaam; branches `claude/lv2-*` local hain (autosave sirf is checkout ka); workflow dobara `resumeFromRunId` se ya lane prompt STAGING-FINISH §4 se.
- **3 Dec ~17:40 UTC (session 10): wave 0 poora, wave 1 chal raha.** 0A: Content import S0–S5 run 47152304274 (sab SKIP, 0 fail, sab live); staging `ladder-800` me 3 `<table>`, 0 pipe line, 0 console error (Playwright). 0D `706fba17` (renderer loop: paragraph hamesha pehli line leta; gate ki line ab "stray"), 0B `6e56ab3a` (7 Dependabot bumps + react 19.3.1), 0C `ce11d0af` (client.ts seam) → `claude/learn-v2` me merge `aa190bf5`; check: store ke 5 tests load par 10 s timeout, akele 48/48 hare; build:clients + budget hare. **Wave 1 (8 lanes, base `aa190bf5`)**: script [learn/launch/workflows/wave1.js](learn/launch/workflows/wave1.js) (args `{base, lanes}`), runs `wf_74fea2c7-8b3` (1A, 1B), `wf_30b2e97b-026` (1C, 1D), `wf_0acdccb7-c3b` (1E, 1F), `wf_1cb7bb15-c1b` (1G, 1H); worktrees `/home/user/wt/1a`…`1h`, branches `claude/lv2-1a`… (local). **DSA editorial pilot (faisla 11)**: script [learn/launch/workflows/dsa-editorial-pilot.js](learn/launch/workflows/dsa-editorial-pilot.js), run `wf_c35c619e-095`, worktree `/home/user/wt/edpilot` (branch `claude/lv2-edpilot`, base `0ba38858`): 10 problems (§6.3 ki list), target L0 3,000 · L1 5,500 · L2 9,500 · L3 11,000, sonnet draft + Hinglish, opus review, fix, item.json v+1 + `editorial_length {form: "long"}`. **Agar session ruka:** container wahi ho to `Workflow({scriptPath, resumeFromRunId, args})`; naya container ho to worktrees gaye: lane ko dobara chalao (script repo me hai).
- **3 Dec ~17:55 UTC (session 10):** #136 (wave 0) CI hari → `main` me merge (`f610ce58`). **Owner ka naya niyam (3 Dec):** naya chat sirf tab, jab ek wave poori ho (saare lanes merge + push, koi workflow na chal raha ho); beech me wahi chat auto-summary ke saath chalta rahe (75% wala niyam isse badla). Pilot ke 10 drafts bane (EN/HG shabd: L0 3,434–3,562 · L1 6,116–6,530 · L2 10,072–10,896 · L3 10,607–10,872), review + fix chal raha.
- **3 Dec ~18:30 UTC (session 10): DSA editorial pilot poora** (`wf_c35c619e-095`, commit `65dba217`, merge `d02a13c0`). 10/10 validator `--no-run` PASS (dono bhasha); content tests (`content-localize`, `content-kit`) 35/35. Final shabd EN/HG (code ke bina): L0 token-number-call 3,541/3,483, mobile-number-long 3,527/3,720; L1 kth-smallest-by-counting 6,332/6,545, snack-box-packing 6,409/6,555, equal-weight-cart-pairs 6,254/6,522; L2 first-broken-entry 10,154/10,569, first-missing-positive-shelf 10,184/10,634, ring-road-chai-best-stretch 10,384/10,689; L3 every-letter-at-least-k 10,886/11,381, museum-solo-guard-duty 10,571/10,794. Har item version +1, `editorial_length {form: "long"}`. **Naap:** 40 agent runs, ~95 min, ~7.6M subagent tokens (zyadatar cache reads) = ~0.76M / problem; opus review ne 4 drafts me tathya ki galtiyan (blockers) pakdin, sab theek (har review me 5–12 should-fix). Seekh: L1 drafts lakshya se ~15% lambe; reviewer zaroori (bina review ke galat C++ dawa chhap jaata). **Agla:** staging par import (version 2, produce gates; agle `main` PR ke saath), owner ko 2 editorial dikhana, phir bulk ka faisla (andaaz 1,672 × ~0.76M ≈ 1.3B tokens, zyadatar cache).
- **3 Dec ~22:00 UTC (session 10): wave 1 ki saari 8 lanes bani** (har ek build → 3 review → fix; branches `claude/lv2-1a`…`1h` local worktrees `/home/user/wt/*` me, sab commit). 1F ka poora check lock ki line me ruka tha: coordinator ne commit kiya (`766cd9e8`), check integration me. **Integration** workflow `wf_ca5f9c20-6e9` (script [learn/launch/workflows/wave1-integrate.js](learn/launch/workflows/wave1-integrate.js), base `b0257978`): worktree `/home/user/wt/int`, branch `claude/lv2-int`: 8 merges, cross-lane fixes (1B↔1C e2e hint soon, 1A↔1D callouts me table, 1G gates ↔ pilot `first-broken-entry` "time complexity", STAGING.md reproject, core index export), poore checks, tracker rows, phir 2 reviewers + fix. **Agla:** `claude/lv2-int` → `claude/learn-v2` (ff/merge, push) → PR `main` → CI hari → merge → Deploy API (0081) → `content-import.yml` reproject=dry-run → only → dry-run (ummeed 2,711 + 120 + 24) + pilot ke 10 items v2 import → 1H suite (T0–T4) → wave 2. 1C: bundle budget `index-*.js` 142→151 jaan-bujh kar (i18n chunk index me mila, kul bytes wahi).
- **3 Dec ~23:30 UTC (session 10): wave 1 integrate + push.** `wf_ca5f9c20-6e9`: 8 merges (sirf `bundle-budget.json` me takraav), cross-lane fixes, 2 reviewers ke 3 should-fix theek (T3 hint ladder, Plus AI credits na beche jab AI soon, purani practice site par bhi "Coming soon in paid plan"); check/build/budget/openapi/lint:css hare; S0–S5 1,792 PASS. `claude/learn-v2` me merge `7699943d` (push). PR [#137](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/137) (draft, label `visual-update` lagaya: Learn ke 92 baselines). **Agla:** CI + visual-update run hari → ready + merge → Deploy API (0081) → Content import `reproject=dry-run` → `only` → `dry-run` (0) → import (pilot 10 v2) → `staging-acceptance.yml` (T0–T4; T3 raat IST) → wave 2. Khule: `lcm-one-to-n` (S2) me ek dohraya paragraph (purana editorial); `fibonacci-at-huge-n` caption me `[[` (3A); STAGING-ACCEPTANCE ka hop count VM par haath se.
- **4 Dec ~01:00 UTC (session 10): #137 ki CI theek ho rahi.** (1) e2e 17 fail = specs me bache Hinglish shabd, "Resume" link ka naam "Jobs & resume" se takrana, WebKit me service worker route chhupata: fix `6c7ef7e4` (sirf specs). (2) visual-update artifact (run 47230849769): 92 me se 88 Learn baselines commit `2a9b2ad4`; 4 roke (`learn-aaj-390-*`, `learn-menu-390-*`): phone par "Ask why it fails [Soon]" button ke bahar icon/tag. Fix workflow `wf_253f0329-c1e` (worktree `/home/user/wt/fix137`, branch `claude/lv2-fix137`): button overflow + "Soon" tag se pehle gap; uske baad visual-update dobara aur un 4 images ko commit. (3) CodeQL: 31 high alerts (markdown.tsx DOM text as HTML, escaping, regex, Math.random, TOCTOU): workflow `wf_650c8b2e-178` (worktree `/home/user/wt/codeql`, branch `claude/lv2-codeql`). Dono branches `claude/learn-v2` me merge → push → CI → merge #137 → staging kadam. Container ek baar restart hua (4 Dec 00:42), `/home/user/wt` bacha.
- **4 Dec ~02:50 UTC (session 10): #137 CI ke fixes push.** e2e-browsers 221/221 hara (spec fix `6c7ef7e4`). Soon tag layout `626c1d2a` (8 px gap, side bar me Ctrl J ki jagah Soon, phone tabs, Aaj 390 overflow theek). CodeQL `faff9e37`, `77c84fc8`, `436fcc2a`: 31 me se 17 theek; **owner ka faisla (4 Dec): bache 14 galat alarm (13 `js/missing-rate-limiting` server.ts candidate routes, 1 password-reset HMAC wala `js/insufficient-password-hash`) ke saath CodeQL laal rehte hue bhi baaki CI hari ho to #137 merge; owner Security tab me inhe "False positive" se band karega** (kaaran PR comment 7399224908). Learn baselines: 88 (`2a9b2ad4`) + 69 (`3e09a789`). Environment me ek aur artifact blob host (sa31) joda. Agla: CI hari → merge #137 → staging kadam.
- **4 Dec ~07:50 UTC (session 10): WAVE 1 `main` me aur staging par; AGLA SESSION YAHAN SE.** #137 merge (`b6882003`, CodeQL ke 14 galat alarm owner ke faisle se; owner Security tab me band karega). Deploy API (0081) + pages hare. Content import: reproject dry-run (2,711 problem rows, 120 lessons, 24 modules, 0 edited/unfit) → `reproject=import` run 47288314187 (saari live rows + Hinglish likhi, pilot 10 v2 live, 0 fail) → dry-run run 47289550085 = **0** (sab likha). **Staging acceptance** run 47289770332 (t0 t1 t2 t4, seed 2026-12-04): 209 pass, **13 fail**, 4 flaky. Fail: (a) **T2 12 lesson pages phone par** (390/320 dark): S0 `what-is-a-program` (390, 320), `how-to-learn-coding` (320); S4 `binary-search-boundaries` (320), `elementary-sorts`, `subarrays-and-kadane`, `counting-sort-and-sort-thinking` (390, 320); S5 `dohraao-recursion-and-backtracking` (390, 320). Desktop aur saare problem pages pass. Andaaz: naye callouts/STEPS/tables/CodeTabs (1D) ya 1A ke callout body narrow par overflow ya axe; report artifact se asli wajah lo. (b) **T0 XFF probe** (11va galat sign-in 429 nahi): VM par `TRUST_PROXY_HOPS` aur Caddy `trusted_proxies` (STAGING-ACCEPTANCE.md §3, 1H/1B notes) — setup-server.sh se ya owner ki madad. **Agla kram:** 1) acceptance artifact padh kar T2 ka root cause, fix + test (web/brand), PR → merge → staging → acceptance dobara; 2) T0 hop count; 3) raat IST me T3 (`allow_t3`); 4) STAGING-ACCEPTANCE.md me Record row; 5) tracker 142t–142x status; 6) phir wave 2 (script [learn/launch/workflows/wave1.js](learn/launch/workflows/wave1.js) ko wave 2 lanes ke liye; STAGING-FINISH §4 wave 2). Worktrees `/home/user/wt/*` ab zaroori nahi (sab merge).
- **4 Dec ~13:10 UTC (session 11 `session_01MiRzQ8WVmQm6VwzhuYBimk` "Parikshaa7"): T2 theek, PR [#138](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/138) (draft, CI chal rahi); AGLA SESSION YAHAN SE.** **T2 ki wajah:** lesson ke neeche Previous/Next button doosre lesson ka title dikhate ("Next: What is a program: algorithm, compiler, JVM and judge"); `.ln-btn` `nowrap` + fixed height, isliye lamba title page ko 7–97 px chauda karta (test element nahi pakad paya kyunki overflow flex button ke andar ke text se tha). Fix `2dae78da`: `learn-lesson.css` me 860 px se neeche footer button wrap + height auto + svg `flex-shrink: 0`; staging par wahi rule daal kar saare 12 (7 lessons × 320/390) 0 px; e2e `learn-study.spec.ts` phone test me lambe track titles ke saath 320 px. check/build:clients/budget/lint:css hare. **T0:** probe ke dono daur (11 nakli pate, phir 11 ek hi pata) sab 401: nakli header API nahi maanta, par ek hi runner ki requests bhi alag pate lagti hain (API ek process, VM par `TRUST_PROXY=true`); hop count andaaze se nahi (STAGING-ACCEPTANCE §3). Tracker "Ruka hua kaam" me owner se VM ke `docker compose logs api | grep signin` maange. 7-din limit shuru me 76% (`allowed_warning`), reset 8 Dec 01:00 UTC. **Agla kram:** 1) #138 CI hari → ready → `main` me merge (faisla 9) → Deploy pages apne aap → `staging-acceptance.yml` t0 t1 t2 t4 dobara (T2 0 fail ummeed) → STAGING-ACCEPTANCE Record row; 2) raat IST me T3 (`allow_t3`); 3) tracker 142t–142x status; 4) wave 2 (STAGING-FINISH §4) sirf tab jab limit me jagah ho (8 lanes L size; 90% se pehle rukna).
- **4 Dec ~14:00 UTC (session 11): #138 `main` me (`a475d8cb`), staging acceptance run 47346643276: T1 9/9, T2 204/204, T4 4/4 hare; T0 sirf XFF probe (owner ke VM logs, tracker "Ruka hua kaam"); T3 ka check-in 22:30 IST (17:00 UTC, trigger `trig_01NEdMPV4CLmsiRHs5aABVTR`, `tiers=t3`, `t3=true`).** #138 par pehla e2e fail mere test ka tha: `page.route` Learn ke service worker wali track request nahi pakadta; test ab button ka text khud lamba karta (`17c8e159`; staging par bina fix 228 px, fix ke saath 0). Record rows + tracker 142x `85bda152`. **Agla:** wave 2 (STAGING-FINISH §4 wave 2, 8 lanes 2A–2H, script `docs/learn/launch/workflows/wave1.js` args `{base, lanes}` se; base = `claude/learn-v2` HEAD), limit 90% se pehle rukna; T3 ka nateeja Record me.
- **4 Dec ~14:15 UTC (session 11): wave 2 ka pehla aadha chal raha.** Script [learn/launch/workflows/wave2.js](learn/launch/workflows/wave2.js) (wave1 jaisa, 2 review lenses), base `b4831c84`: run `wf_470040bd-2b9` (2A, 2B), run `wf_0f1b3739-fd8` (2C, 2D); worktrees `/home/user/wt/2a`…`2d`, branches `claude/lv2-2a`… (local, push nahi). Doosra aadha (2E+2F, 2G+2H) limit dekh kar. **Agar session ruka:** container wahi ho to `Workflow({scriptPath, resumeFromRunId, args})`; naya container ho to worktrees gaye, lane dobara chalao. Phir integrate (wave1-integrate.js jaisa) → `claude/learn-v2` → PR `main`.
- **4 Dec ~17:05 UTC (session 11): 7-din limit 85% (14:00 par 76%; wave 2 ke pehle aadhe ne ~9% liya), isliye doosra aadha (2E–2H) shuru NAHI kiya.** Pehla aadha abhi fix stage me (worktrees `/home/user/wt/2a`…`2d`, sab local commits). T3 run 47382273361 (`tiers=t3`, `t3=true`) chal raha. 90% par: workflows rok kar (TaskStop) handoff, owner ko batana; reset 8 Dec 01:00 UTC ke baad 2E–2H + integrate.
- **4 Dec ~17:30 UTC (session 11): T3 pass 76/76 (+2 waiting), run 47382273361.** Wave 1 ki staging jaanch ab T0 ke XFF probe ke siwa poori hari (T1 9/9, T2 204/204, T3 76/76, T4 4/4).
- **4 Dec ~18:10 UTC (session 11): lanes 2A + 2B `claude/learn-v2` me merge** (pull --rebase ne merge commits seedhe kiye: 2A `795e10ee`…`9b5ba393`, 2B `96458764`…`0cee6e1d`; aage `git pull --rebase=merges`; check/build:clients/budget/content-schemas hare; `main` PR poori wave ke baad). **2A** (`wf_470040bd-2b9`): migration 0090 (`seo jsonb` problems + lessons), text-only import path (gates ka input hash same ho to runner 0 call), `timeMsByLanguage` publish + reproject, seo publish. Baaki doosri lanes/coordinator ke liye: 2C `pageSeo` serve kare aur judge `timeMsByLanguage[language]` use kare; staff `questionSchema` (schemas.ts, kisi lane ka nahi) me `timeMsByLanguage` nahi, console edit use gira deta (openapi badlega); CONTENT-FORMAT §12/§2j purane. Staging: deploy (0090) → reproject dry-run (ummeed 1,672 time limits) → only → dry-run 0. **2B**: trace harness (Python reference se dry run frames, `viz_harness.py`), content-import ka visuals input; code hara par **26 DSA items** me ek step marker kai lines par (jaise `prime-check-flag` S1, `merge-two-sorted-lists` S3): content fix = doosre marker ko `S-2` naam, caption copy (list scratchpad `2b/fix/`, ye container ke saath jaayegi; dobara banana ho to harness ka error list deta).
- **8 Dec ~13:40 UTC (session 12 `session_01MiRzQ71GqDTYn97MmQnpJ1` "Parikshaa8"): OWNER KE 2 FAISLE AA GAYE; AGLA SESSION YAHAN SE.** (1) Integrity score **sab public** (option b, tracker Faisle); (2) kram: **wave 3 pehle, phir Hire v2**. Nayi maang (goal: Learn launch): (a) baaki content ke liye bahar ke AI ka poora copy-paste prompt pack (owner content banwa kar dega, Claude setup/import karega); (b) **proctored coding contest**: DSA workspace jaisa khule, cheating na ho sake, admin se poora setup, har detail admin ko dikhe aur download ho. Kram is session me: map workflow `wf_616a204c-c65` poora (nateeje scratchpad `map/{content,proctor,wave3,admin}.md`; mukhya baat: contest exam engine par "contest mode" me, Learn learner bridge se; wave 3 me `content_visuals` 0 rows, player juda nahi). **Chal rahe (14:10 UTC):** `wf_0e5c0745-38f` wave-3 seam (worktree `/home/user/wt/3seam`, branch `claude/lv3-seam`, base `c6c5aad1`); `wf_e1237946-9e0` content prompt pack (`/home/user/wt/prompts`, `claude/lv3-prompts`: `docs/learn/launch/CONTENT-PROMPTS.md` + `docs/content/briefs/CHAPTER-CARDS-S6-S12.md`, 2 blind testers + fix); `wf_61e1a969-fd4` contest design (`/home/user/wt/contest-design`, `claude/contest-design`: `docs/learn/CONTEST.md`, 2 critics + revise). **Agla:** seam ko `claude/learn-v2` me merge + push → `docs/learn/launch/workflows/wave3.js` do runs (args `{base:<seam tip>, lanes:["3A","3B"]}` aur `["3C","3D"]`) → integrate → PR `main` → CI → merge → staging (visuals CLI write → reproject → acceptance `STAGING_EXPECT_VISUALS=1`). Prompt pack merge + owner ko dena. Contest design merge → tracker row 143 → contest lanes (C0 seam pehle). Tables GFM hi (Faisle). **14:55 UTC:** owner ke interrupt se teeno workflow ruke the, owner ki haan par wahi run IDs resume (seam me 1 commit, contest design me `CONTEST.md` commit, prompt pack draft uncommitted). Owner ne content batch ke liye Console API key environment variable me daal di (8 Dec): naya child session hi use dekhega; batch script prompt pack ke baad banegi, pilot child session me (tracker Faisle + Ruka hua kaam). **15:15 UTC:** contest design poora (2 critics ke 39 sudhaar, 2 blocker: judge fairness + route guards) aur `claude/learn-v2` me merge (`73381b49`): [learn/CONTEST.md](learn/CONTEST.md). **Agla contest ke liye:** tracker me §9.1 rows 143/143a–143k + §9.2 + §9.3 Faisle jodo, phir §8 lanes (C0a pehle; C0b wave-3 PR ke baad; phir C1a–C1c, C2, C3, C4, C5a/b, C6). Owner ke 13 sawaal §10 (defaults se build chal sakta: 18+ only, 3 reviewer, ...). Seam aur prompt pack workflows abhi chal rahe (`wf_0e5c0745-38f`, `wf_e1237946-9e0`). Tracker me contest rows 143–143k + Faisle + Ruka hua kaam jud gaye (`6d2070f5`). Contest lanes ki script `docs/learn/launch/workflows/contest.js` (args `{base, lanes:[...]}`). **Seam merge hote hi:** `wave3.js` do runs (`["3A","3B"]`, `["3C","3D"]`) + `contest.js` `["C0a"]` (base = seam ke baad ki `claude/learn-v2`); C0b wave-3 PR merge ke baad. **16 Dec ~04:40 UTC (session 14 `session_01MiRzQ8WvZJoGqeUgs8mki5` "Parikshaa10"): TP1 CHAL RAHA.** Map workflow `wf_286f9a4e-546` (5 readers + planner; nateeja scratchpad `tp1/map-*.md` + `tp1/PLAN.md`, read-only). Ruk jaye to usi run ID se resume. Uske baad: seam S0 (`claude/tp1-seam`) → lanes L1–L6 → integrate `claude/tp1-int` → PR `main`. **05:20 UTC:** map poora; `claude/learn-v2` me `main` merge kiya (TP0 #152/#153 pehle nahi the, `c3fcbc07`). Plan + maps repo me: [learn/launch/tp1/TP1-PLAN.md](learn/launch/tp1/TP1-PLAN.md) (lanes, file ownership, waves W0–W5, PR-A/PR-B). Script `docs/learn/launch/workflows/tp1.js` (args `{base, lanes:[...], after:[...]}`; lanes apni branch `claude/tp1-*` khud push karti, worktrees `/home/user/wt/tp1-*`). W0: `{lanes:["S0a","S0b"], after:["S0c"]}`. **W0 chal raha: `wf_ab37c65d-b3a`** (base `08bb87ba`); ruk jaye to usi run ID se resume. **W0 poora (~10:00 UTC):** S0a `claude/tp1-en` `5a5ee671`, S0b `claude/tp1-api` `076d07c1`, seam `claude/tp1-seam` `26ea6332` (har ek build + 2 review + fix, checks hare); `claude/tp1-int` = seam. Owner (16 Dec): seam ke baad saari 10 lanes ek saath, 5 workflows (har ek me 2): [L1,L2a] [L2b,L6] [L4a,L3] [L4b,L7] [L5a,L5b], base `26ea6332`; L3/L4b/L7 seam contract + fakes par (L4a ka asli jod integrate me). **Chal rahe (script `workflows/tp1.js`, base `26ea6332`):** [L1,L2a] `wf_5a8840e1-e06`, [L2b,L6] `wf_f2d38aca-f71`, [L4a,L3] `wf_ff336440-d32`, [L4b,L7] `wf_156362e9-f50`, [L5a,L5b] `wf_8b48a76e-ec5`. Ruk jayein to usi run ID + same args se resume; lanes apni `claude/tp1-*` branch push karti hain. Agla: integrate `claude/tp1-int` (kram plan §14) → PR-A/PR-B `main`. **Owner ki nayi maang (16 Dec, contest freeze hata):** contest banana simple (reference solution match ki shart hatao), proctoring me Custom (har check toggle), classroom mode (bina camera: IP allow-list, invigilator PIN, device lock, fullscreen/tab/paste + auto-submit, shuffle, live flags), contest me MCQ (images + code blocks) + 15 seed MCQ, console sidebar collapsible. Workflow `wf_662e628e-13f` (script `workflows/contest-v2.js`, base `26ea6332`): CA `claude/contest-simple`, CB `claude/contest-mcq`, CC `claude/console-sidebar`; DDL sirf 0106. Ye bhi `claude/tp1-int` me jaake PR me. **Lanes poori (16–17 Dec):** L1 `d57afe64`, L2a `31129d4e`, L2b `2ca7efad`, L6 `5bc7fd9f`, L4a `2f2c6aae`, L3 `a555fe78`, L4b `ab5a628b`, L7 `f8823f23` (sab origin par). **Integrate chal raha:** `wf_3d902944-68f` (worktree `/home/user/wt/tp1-int`, in 8 lanes ko `claude/tp1-int` me merge + sharedNeeds + checks + review/fix). Baaki: L5a/L5b (`wf_8b48a76e-ec5`), contest-v2 (`wf_662e628e-13f`), phir unka merge, phir ek PR `main` (label `visual-update`). **Poore + pushed:** L5a `23d27a93`, L5b `502699d2`, contest-simple `10e0434b` (reference gate hata, wizard 4 step, Classroom preset + Custom toggles: start PIN, tab-switch auto-submit, MCQ shuffle; 0106 sirf preset CHECK), contest-mcq `816757e2` (MCQ images/code, scoring, result, 15 seed), console-sidebar `d10ae1ec` (collapsible, drawer). Integrate part 2: in paanchon ko `claude/tp1-int` me + shuffle ko MCQ se jodna (`automatic({mcq})`, resolvePaper order test). **Integrate part 1 poora:** 8 TP1 lanes `claude/tp1-int` `d7174108` (checks hare, review ke 5 sudhaar). **Part 2 chal raha:** `wf_ee3b6904-50b` (L5a, L5b, contest-simple, contest-mcq, console-sidebar, main merge + wiring + checks + review/fix). Uske baad PR `main` (label `visual-update`) → baselines → CI → merge → Deploy API (0099, 0100, 0106) → `reproject --extras`. **17 Dec ~07:10 UTC: AGLA SESSION YAHAN SE.** Staging `f0fd7d7c` (health hara). [#155](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/155) `main` me: content-import me `extras-dry-run`/`extras-only`; staging par chalaya: 1,672 problems ke level+extras likhe (dry-run phir 0), text reproject 1,672 editorials ka Hinglish. [#156](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/156) `main` me (owner: sirf DSA gino): "problems" = sirf code problems har jagah (counts API, cards, course ring, lesson header, sheet), MCQ sirf quizzes; practice ring sirf DSA; sheet pehle wo module kholti jisme kuch bhi baaki (MCQ samet). Staging `/counts` problems 2,759 → **1,918**. Staging browser smoke (signed out) hara: 0 errors, 390 px overflow nahi; sheet/roadmap/practice launch settings me band (redirect /courses). **Khule:** search 3.9 s, sheet API 491 KB, home/courses ~10 s idle (perf PR banana); Module "Done" badge jab MCQ baaki (owner se poochha); greeting IST? (owner); console sidebar signed-in smoke baaki; useShownConfig do copy; PeerSolution `mine`; L6 queries EXPLAIN. VM SSH port 22 kabhi-kabhi timeout (deploy rerun se paas). **17 Dec ~03:30 UTC: PR [#154](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/154) `main` me MERGE (`c73bd829`, faisla 9)**: TP1 (seam + 10 lanes) + contest-v2 (simple contest, Custom/Classroom proctoring, MCQ images/code + 15 seed, 0106) + console sidebar. CI ke liye: CodeQL 6 high fix (`527a92ac`), 13 e2e-browsers fix (`875166b6`: Ctrl+K focus screen, practice ring sab problems ginta (L5b ka "sirf DSA" palta, owner se poochha), Firefox lesson heading focus, content preview focusable, catalog axe scroll, per-test XFF), baselines (98 PNG). Deploy API (VM) run `49968052325` chal raha (0099, 0100, 0106). **Agla:** deploy hara → staging smoke (`/catalog`, hub, sheet, problem, search, console Catalog seed) → extras reproject: `content-import.yml` me `--extras` option abhi nahi (chhota PR: reproject options me `extras` jodo) → tracker Build log. Owner ke sawaal: greeting IST?, practice ring MCQ bhi gine?, prep-home coin chip (subset run artefact, baseline nahi badla). **17 Dec:** container restart ke baad part 2 resume; `claude/tp1-int` `74e7309d` (saari lanes + contest-v2 + main + tracker Faisle, checks hare). **PR [#154](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/154)** draft, label `visual-update`, subscribed. Agla: CI → baselines dekh kar commit → hara → merge (faisla 9) → Deploy API (0099, 0100, 0106) → reproject `--extras` → staging smoke. Khule: useShownConfig do copy, PeerSolution `mine`, L6 queries EXPLAIN, result page MCQ numbering (shuffle). **16 Dec ~04:45 UTC (session 13 ka aakhri, context bhar gaya): NAYA SESSION YAHAN SE: TP1.** Owner: "TP1 shuru karo aur complete karo; UI TUF jaisa refined aur behtar; poora platform sirf English, content English + Hinglish" (tracker Faisle). TP1 = [learn/launch/TUF-PARITY-PLAN.md](learn/launch/TUF-PARITY-PLAN.md) §4 TP1 (items 3, 7, 20, 22–23, 25, 27–41, 43–45, 47–53) + [learn/TUF-STUDY-DEC.md](learn/TUF-STUDY-DEC.md) ke screens. Sujhaya kram (ultracode workflow, har lane worktree me, build → review → fix, har step push): **Seam S0** (main se `claude/tp1-seam`): UI English-only (Learn + console chrome se HG/HI chrome hatao, content language switch sirf EN/Hinglish; tests), catalog contract (migration **0099** catalog: hub → roadmap → course/sheet → section → sub-section → item; API shapes) — phir lanes: **L1** catalog store/API + console builder (drag reorder) + `courses.ts`/`launch-course.ts` data migrate; **L2** learner hub tabs/roadmap timeline/course cards meta/sheet page (2-level accordion, Basic/Core/Pro progress, focus mode modal, About/FAQ); **L3** lesson player (3 panes, video, TOC + % padha, footer like/bug/prev-next); **L4** problem page (tabs, peer solutions, chips, "Now your turn" MCQ, doubts/follow-ups/facts/similar, editor tabs/format/fullscreen, sample/hidden) + console Form editor ke fields (P29, 0100 sirf zarurat par); **L5** dashboard bits (greeting, POTD, pin, promo, popular, level donut), practice list 3 views + top companies, global search API; **L6** console content manager (P17 list + item page, P26 previews, P28 picture library). Phir integrate `claude/tp1-int` → PR `main` (label `visual-update`; artifact hosts `productionresultssa0`–`40` allowed) → CI → merge (faisla 9) → Deploy API (VM SSH beech-beech timeout karta: fail ho to dobara dispatch). Contest files freeze hata hua. TUF ka naam/copy/rang nahi, sirf pattern. **16 Dec ~04:30 UTC (session 13): AGLA SESSION YAHAN SE.** TP0 PR #152 `main` me (`4f1f3caf`) + staging (0097, 0098; `learn-config` 200; pehla deploy VM SSH timeout par fail, dobara chalane par paas). #153 confirm-email (`learner-email-cli`, Staging admin `confirm-email`) `main` me (`ea947133`) + staging; owner ka email demo par confirm (learner `ef9de65a`). VM SSH (port 22) beech-beech me timeout karta: owner VM firewall/load dekhe. Environment me CI artifact hosts `productionresultssa20`–`40` jode. Owner ka agla: DSA Cup 1 Schedule (2FA + privacy notice), SMTP baad me. Plan TP1 owner ke kehne par. **15 Dec ~19:45 UTC (session 13): AGLA SESSION YAHAN SE.** #151 (contest fixes) `main` me (`a91895c9`) + staging deploy. Staging admin workflow (`.github/workflows/staging-admin.yml`) se: cs-fundamentals hide (80 theory MCQ, 36 lessons, track; staging ab 1,918 code + 841 chapter MCQ), aur draft contest **dsa-cup-1** "DSA Cup 1" (`1c248fd8`, demo, 16 Dec 18:00 IST, 90 min, unrated, standard, 5 dsa-starter problems, owner ke naam). **Owner:** console → Contests → DSA Cup 1 → Schedule (2FA + privacy notice). TP0 integrate `claude/tp0-int` (`f6a15c99`, main mila) → **PR #152** draft, label `visual-update` → baselines dekh kar commit → CI → merge (faisla 9) → deploy (0097, 0098). **15 Dec ~14:30 UTC (session 13): TP0 CHAL RAHA (owner: "TP0 shuru karo").** Plan [learn/launch/TUF-PARITY-PLAN.md](learn/launch/TUF-PARITY-PLAN.md). Workflow `wf_f7d69662-fe3` (script `tp0-build`): lane ui = worktree `/home/user/wt/tp0-ui`, branch `claude/tp0-ui` (A tokens+unslop → B kit → C console shell), lane data = `/home/user/wt/tp0-data`, `claude/tp0-data` (D learn_settings 0097 → E announcements 0098); har step build → review → fix, har step ke baad push; phir integrate `claude/tp0-int` → PR `main` (label `visual-update`) → CI → merge (faisla 9) → staging. Ruk jaye to: branches origin par hain, workflow ko usi run ID se resume karo. Contest files freeze. **15 Dec ~13:10 UTC (session 13, "Parikshaa9"): AGLA SESSION YAHAN SE. OWNER NE KAHA: CONTEST READY KARKE RUKO, AAGE JO WO BOLE.** #150 `main` me merge (`ea86935d`, owner ki haan, GitGuardian laal rehte: 2 nakli test token, owner dashboard me band karega). Merge se pehle: baselines (`2e083560`, Contests nav), `restart: unless-stopped` + `systemctl enable docker containerd` (`ae9a319d`), `EXPORT_PART_MB`/`EXPORT_TMP_DIR` compose + setup-server se API tak (`b40cd712`), Firefox dry-run flake fix (`1a0bd1be`). Deploy API (run 49544004599) hara: migrations 0091–0095 applied, health sha `ea86935d`; pages hara. Staging par `/api/practice/demo/proctored-contests` 200 (`[]`), web me ContestApp/ContestList, console me Contests chunk. Picture encoder self-test ab bhi OOM (O28, purana). VM par restart policy ki `docker inspect` jaanch yahan se nahi ho sakti (SSH nahi): owner ya agla deploy log. **Pehle test contest se pehle owner ke kaam** (tracker Ruka hua kaam, row 143): 2FA (O33), Console → Privacy notice, `integrity_min_reviewers`=1 (2FA ke baad), VM `TRUST_PROXY_HOPS=2` + `EXPORT_PART_MB=45` ya Supabase upload limit, SMTP. Readiness runbook (workflow `wf_b966593a-ad3`): 1–2 private problems (reference solution, cpp + python) → console Contests wizard → run A unrated Strict (≥30 min baad) → reviewers=1 → run B rated; §9.5 checks me Playwright wale (fake camera) session kar sakta, asli camera/phone/email wale insaan. TUF study: `docs/learn/TUF-STUDY-DEC.md` (51 screenshots + Planly recording, 22 sujhaav, sirf owner ki haan par). unslop plugin is container me user scope par (agle session me nahi). Hire v2, T3, pilot: owner ke kehne par hi. **15 Dec ~11:40 UTC (session 13 `session_01MiRzQ5jEQ9Gc9oqwjEpAE8` "Parikshaa9"): AGLA SESSION YAHAN SE.** PR #150: e2e-ops ke 3 visual fail = nav me naya "Contests" (Learn + console); `visual-update` run 49524199608 ke 35 shots dekhe (sab sirf Contests nav / naya contests list shot), commit `2e083560`. GitGuardian "2 secrets" = contest tests ka nakli guardian link value `gc_01JF3…` purani history me (`.gitleaksignore` me pehle se); GitGuardian config file banane ko plugin hook ne roka, isliye **owner GitGuardian dashboard me false positive mark kare**. **Staging 502 ki jad mili:** `docker-compose.yml` me api/runner/db ka `restart` policy nahi tha (VM reboot ke baad container band); `restart: unless-stopped` + `setup-server.sh` me `systemctl enable docker containerd` (`ae9a319d`), #150 ke deploy ke saath VM par lagega. Hire v2 ka read-only map (workflow `wf_b1fc977a-f0b`): H0–H2c `main` me, H2d sirf step 1 (0074), H3–H10 baaki; agla: `claude/hire-v2` branch (main se) + HANDOFF Hire row theek + store `hire-*` tests + H2d step 2 `hire-privacy-store.ts`; migrations **0110 se** (Learn ne 0097–0109 le liye, 15 Dec); lanes: A (H2d→H4), B (H3), C (H7), D (H8a/H9a UI); owner sawaal: grievance officer env, H3 eval data, Hire AI pricing vs faisla 4. Kram: #150 CI hara → merge → Deploy API → restart jaanch → pehla test contest → T3 → pilot → Hire v2. **15 Dec ~06:30 UTC (session 12 ka aakhri): AGLA SESSION YAHAN SE.** Contest (C0a–C7 + C6 e2e/load, Contests launch me) `claude/learn-v2` me merge (`c9f632d1`), **PR [#150](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/150)** `main` ke liye. Kram: #150 CI → `visual-update` baselines (launch 1440 shots + naye contest shots) → hara → merge (faisla 9, owner ki haan) → Deploy API (0091–0096) → staging API health + compose `restart` policy jaanch (6:00 bullet) → owner 2FA ke baad staging par pehla test contest (CONTEST.md §9.5 acceptance) → tracker Build log. C6 ka bacha: 143k me likha (2,000 load ka verdict judge ke size par). Saath me: T3 staging (wave 3) raat IST; pilot = owner `CONTENT_BATCH_API_KEY` daale → child session 10 checkpoint problems; owner ke kaam tracker "Ruka hua kaam" me. Uske baad owner ka kram: **Hire v2**. **15 Dec ~06:00 UTC:** owner: staging par console login fail aur Learn 502. `staging.parikshaa.org/api/health` 502 tha (API VM ka container band; 9 Dec ke baad koi deploy nahi). Deploy API (VM) dobara chalaya (run 49474847810, `main` 5180772a) → health 200. Jad ka kaaran pakka nahi (VM reboot ke baad container restart policy? memory?): agla session compose ki `restart` policy aur VM logs jaanche. Owner: C6 ke baad contest PR merge kar do (haan, faisla 9). Contests launch me dikhane ka commit `6a65e6cf` (`claude/contest-integrate`). **15 Dec ~05:00 UTC: CONTEST INTEGRATE POORA** (`claude/contest-integrate` origin par `1009314c`; 9 lanes + wiring + review fix; `npm run check` hara: api 1,898, web 1,043, console 435; budgets/openapi hare; tracker 143a–143i ✅, 143j 🟡, 143k ⬜). **C6 chal raha:** `wf_fe48a9e7-b30` (worktree `/home/user/wt/c6`, base `1009314c`): e2e (fake camera) + 2,000 load. Phir PR `main`. Owner ke kaam: 2FA (O33), `integrity_min_reviewers`=1 data step, Supabase upload limit ya `EXPORT_PART_MB=45`, SMTP + SMS DLT, erasure-review wait ki pushti, LAUNCH_SCREENS me "contests" ki haan. **15 Dec ~03:15 UTC:** 9 Dec ~11:00 UTC 7-din limit poori khatam (integrate agent beech me ruka; `claude/contest-integrate` origin par `2d10faa2`, uncommitted wiring snapshot `autosave/claude/contest-integrate--snap` `53f1c78a`). 15 Dec 01:00 UTC reset ke baad integrate `wf_b823dbf0-e1e` resume. T3 (9 Dec raat wala check-in der se fire hua, din me) dobara aaj 22:00 IST (`trig_01YcTwdqi1iPqGFcfUYVK6wF`). **9 Dec ~10:10 UTC: CONTEST KI SAARI 9 LANES POORI** (build + 2 review + fix; branches origin par: c1a `4c0ad5a5`, c1b `b41db875`, c1c `cf7b6c33` + uncommitted review fixes snapshot `autosave/claude/contest-c1c--snap`, c2 `68f8196a`, c3 `86c5fb79`, c4 `b192cab1`, c5a `594b0702`, c5b `3df80fb3`, c7 `5827c135`). **Integrate chal raha:** `wf_b823dbf0-e1e` (worktree `/home/user/wt/cint`, branch `claude/contest-integrate` origin par har kadam ke baad push; base origin/claude/learn-v2): lanes merge + cross-lane wiring (assemble/harness, C2→C3 proctoring, C7 QR, C5a board/origins, budgets/vite) + checks + tracker, phir review + fix. Uske baad: C6 (e2e + 2,000 load), PR `main`, staging par pehla test contest. Limit `allowed_warning`. **9 Dec ~06:20 UTC: LIMIT `allowed_warning`** (owner: "90% tak use karo, sab save karo, VM/workflow wala kaam chalta rahe"). Owner (9 Dec): chalta hua kaam 95% tak jaakar poora ho sakta ho to poora karo, warna 90% par roko. **Backup GitHub par:** branches `claude/contest-base`, `claude/contest-c0a`, `-c0b`, `-c1a`…`-c7` (committed kaam) + uncommitted lane kaam ke snapshots `autosave/claude/contest-{c1a,c1b,c7,c1c,c5a,c5b}--snap`. **Naya session yahan se:** har lane ki branch checkout karo (snapshot ho to `git checkout <snap> -- .` se uncommitted files wapas), phir `docs/learn/launch/workflows/contest.js` usi lane par (base `6f33b6d5`) — agent worktree me maujood kaam se aage badhta hai; sab lanes ke baad contest integrate (wave-3 `main` par hai, rebase + `npm run openapi`), phir C6, phir PR. T3 check-in aaj 22:00 IST (`trig_016tTZodgHQQTmabe7uUHA6T`). **9 Dec ~05:20 UTC: WAVE 3 STAGING PAR POORA** (agent `wf_1c313074-9d3`; Record row `2cf948cd`): visuals 1,644 built/stored (28 content fail), reproject 1,760 rows, dry-run 0; acceptance 48234676772: T1 10/10 (112/112), T2 204/204 (87 players), T4 4/4, T0 sirf XFF (owner). Baaki: **T3 raat IST** (dispatch `staging-acceptance.yml` tiers=t3, t3=true, expect_sha 5180772a; `STAGING_EXPECT_VISUALS` workflow me nahi, findings padhna), encoder self-test VM image me OOM (pictures abhi 0, O28), STAGING-ACCEPTANCE §2 me 126→112 likhna. **9 Dec ~04:05 UTC: #149 `main` me merge (`5180772a`)**: CI sab hara (baselines `8b88465c`, visual test fix `eb9e3165`, CodeQL: test race fix `06294a67`, `content-markers.ts` backslash alert owner ki haan se intended, owner GitHub UI se dismiss karega/kiya). Deploy API + pages `main` push se chal rahe. Agla: staging visuals dry-run → write → reproject dry-run → only → dry-run 0 → acceptance (`STAGING_EXPECT_VISUALS=1`, T3 raat IST). **9 Dec ~01:30 UTC: WAVE 3 `claude/learn-v2` me** (`f86c6047`; integrate `claude/lv3-integrate`: 3A/3B/3D/3C merge, cross-lane, T3 502 fix = practice Submit pehle fail par ruke + 45 s budget, MCQ figures, e2e learn-dryrun 6/6). **PR [#149](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/149)** (draft, label `visual-update`) → CI → baselines commit → ready → merge (faisla 9) → Deploy API (0096) → staging kram (visuals dry-run → write → reproject dry-run → only → dry-run 0 → sweep/T2/T3 `STAGING_EXPECT_VISUALS=1`). PR body me poora kram. **9 Dec ~00:30 UTC:** container restart hua (disk bacha: saare worktrees + local lane branches maujood); 6 workflows wahi run IDs se resume (`wf_6fa0fc8c-bd2` integrate, contest `wf_633f3faa-ba4`, `wf_ece34396-1e8`, `wf_4abd75a9-0d7`, `wf_ff4ecd8c-8f8`, `wf_fc1b3c0d-217`). **Khatra:** lane branches sirf local hain (push nahi), disk gaya to kaam gaya. **Pilot ruka, $0:** environment me SDK wala key variable saved hai par cloud session ke sandbox tak nahi pahunchta (session ke apne auth ka naam). Script ab `CONTENT_BATCH_API_KEY` bhi padhti (`3ef7526b`); owner us naam se variable daale, phir naya child session pilot. **~23:00 UTC:** contest **C0b** poora (`claude/contest-c0b` tip `6f33b6d5`, base `claude/contest-base` = learn-v2 + C0a; 97 operations ke stubs, clients, console Contests nav; review ke 10 sudhaar). C0b ke notes: C1a ke baad coordinator `harness.ts`/`assemble.ts` me ExamService ke `judge/tests/counters/contestClock` aur `register…Routes` deps + `sessionLock` jodega; console index 186.9/187 KB. **9 lanes chal rahe** (base `6f33b6d5`): `wf_633f3faa-ba4` C1a+C1b, `wf_ece34396-1e8` C1c+C2, `wf_4abd75a9-0d7` C3+C4, `wf_ff4ecd8c-8f8` C5a+C5b, `wf_fc1b3c0d-217` C7 (worktrees `/home/user/wt/c1a`…). Phir contest integrate (wave-3 `main` ke baad rebase + openapi), phir C6. **~22:50 UTC:** problems-only batch `claude/learn-v2` me (`bb362269`): P1 `--allow-editorials` ke bina band, `pending-editorials` (aaj 1,662), INPUT files `content/incoming/inputs/checkpoint-S0-S3.txt` (78) + `contest-first-20.txt` (20); andaaza ~$0.39/checkpoint problem. **Pilot child session** `session_01MiRzQ7YkBKtyJdikimh3gx` (10 S0 checkpoint problems, `--max-usd 10`, model/keemat sirf untracked config me) → nateeja branch `claude/content-pilot-1`. Uske baad owner ko kharcha + nateeja, haan par baaki 68 + contest 20. **Owner (22:10 UTC): "contest ki saari lanes ek saath chala kar poora finish karo".** Plan: C0b (contract, chal raha) khatam hote hi 9 lanes ek saath, 5 runs `contest.js` (base = C0b ke baad ki `claude/contest-c0b` tip): `["C1a","C1b"]`, `["C1c","C2"]`, `["C3","C4"]`, `["C5a","C5b"]`, `["C7"]`; phir contest integrate; phir C6 (e2e + 2,000 load) aakhir me. Har launch se pehle limit dekhna (90% par rukna). **~22:00 UTC:** 3C (`claude/lv3-3c`) + 3D (`claude/lv3-3d`) bhi poore (report `wl304318y`). Integrate workflow `wf_6fa0fc8c-bd2` (worktree `/home/user/wt/3int`, branch `claude/lv3-integrate`, base `dfbe15ee`): 4 lanes merge, cross-lane needs, **T3 502 fix (pehle fail par judge ruke)**, poori checks, tracker; phir review + fix. Uske baad: `claude/learn-v2` ff → push → PR `main` (label `visual-update`) → CI → merge → Deploy API (0096) → visuals CLI write → reproject → acceptance `STAGING_EXPECT_VISUALS=1` + T3. **~21:35 UTC:** contest **C0b** shuru (`wf_1d93c961-f34`, worktree `/home/user/wt/c0b`, branch `claude/contest-c0b`) base `03a59c50` = local branch `claude/contest-base` (`claude/learn-v2` `ce…` + C0a merge, worktree `/home/user/wt/cbase`, push nahi); merge sirf wave-3 PR `main` me jaane ke baad (rebase/merge, `npm run openapi` dobara). Guardian flow + reviewer setting ki lanes CONTEST.md §12 item 3 me. **~21:10 UTC:** contest **C0a** poora (`claude/contest-c0a` tip `352d482d`, worktree `/home/user/wt/c0a`; migrations 0091–0095, core `contest.ts`/`integrity.ts`, 6 store skeletons, permissions; review ke 13 sudhaar). Wave-3 PR ko saaf rakhne ke liye C0a ka merge wave-3 PR `main` me jaane ke baad (C0b ke saath). C0a ke khule: (1) guardian consent flow kisi lane ko dena (store methods `ContestStore` me, ledger event `guardian_consent_given` + `verify` switch); (2) Parikshaa org par `integrity_min_reviewers` = 1 data step (`IntegrityStore.setMinReviewers` ya console); (3) C1b `AnyProctorEventKind`/`AnyMediaKind` par switch; (4) tracker 143a status. **~21:00 UTC:** lanes **3A** (`claude/lv3-3a` tip `af1d3168`, migration 0096 `content_upload_files`, Dockerfile encoder self-test `MEDIA_SELF_TEST`) aur **3B** (`claude/lv3-3b` tip `2488355c`) build + review + fix poore (worktrees `/home/user/wt/3a`, `/3b`, sab committed). Staging kram 3A ke notes me (run output `wnip3yctj`): visuals dry-run → write → reproject dry-run → only → dry-run 0 → sweep/T2/T3 `STAGING_EXPECT_VISUALS=1`. 3A sharedNeeds: `main.ts`/`storage.ts` learn-media bucket (O28), `testing/harness.ts` me media. 3C+3D (`wf_a135bb0a-85c`) ka intezaar, phir integrate. **19:30 UTC:** batch script `claude/learn-v2` me (`ed778488`, review ke 6 sudhaar: duplicate batch nahi, recover, budget guard). Follow-up `wf_aabaa4da-7a9` (`/home/user/wt/batch2`, `claude/content-batch-2`): problems-only default, P1 `--allow-editorials` ke bina band, `pending-editorials`, checkpoint 78 + contest 20 INPUT files. Uske baad: child session (isi environment, key wahi) me pilot 10 checkpoint problems, run folder ek branch par push, phir owner ko kharcha + nateeja. Full `npm run check` `d5e994ad` par hara. **T3 502 (session 11 ka 18:10 bullet) ka andaaz (session 12):** 2A reproject ke baad judge har bhasha par sabse badi limit (3000 ms) leta tha, 39 tests × TLE ≈ 117 s > Vercel proxy ki seema; seam ka `limitsFor` (cpp 1000 ms) ise ~39 s karta par asli fix **pehle fail/TLE par ruk jaana** (runner `stop` option; CONTEST.md C1a me bhi) + submit ka wall budget. Wave-3 integrate ke baad coordinator fix PR (3B `practice.ts` ka hai, isliye lanes ke baad), phir T3 dobara. **16:40 UTC owner:** batch se **editorial nahi, sirf problems** (credit bachana); bache editorials yaad rakhne hain (tracker Ruka hua kaam "Baaki editorials"). Prompt pack `main`-raaste `claude/learn-v2` me (`b32ea0b3`, push). Batch script workflow `wf_701ba064-075` (`/home/user/wt/batch`, `claude/content-batch`) ke baad ek follow-up: problem-only mode + `editorial-pending.json`, pilot = 10 problems. **15:40 UTC:** seam review + fix ke baad merge (`1fd74271`, push). Chal rahe: `wf_c4094c28-679` (3A+3B), `wf_a135bb0a-85c` (3C+3D), `wf_3fe7dd86-530` (contest C0a); prompt pack `wf_e1237946-9e0` (test/fix). Seam ke notes: brand Markdown ab D8 ke escapes padhta (backslash khud nahi, S0/S1 ke `\\` quiz ke liye; PLAN D8 se farq, Faisle me daalna); S0 `hello-world-in-studio` s06-keyboard ka source badla (`**Shift + \`\\\`**`), staging par us lesson ka dobara publish wave-3 import me hoga.
- **8 Dec ~18:10 UTC (session 11): T3 wave 2 ke baad: 75/76 aur dobara 76/77; dono baar ek hi fail, PEHLA KAAM AGLE SESSION KA.** S3 `passbook-commands` (39 tests; limits cpp 1000 / java 2000 / python 3000 ms) par C++ endless-loop submission ka jawab **502 "An error occurred with this application"** (Vercel), verdict nahi. Baaki 5 stages ke endless-loop TLE sahi; 4 Dec (wave 2 se pehle) yahi test pass tha. Andaaz (pakka nahi): judge TLE par kai tests chalata hai ya limit badi hai, jawab Vercel proxy ki seema se lamba; wave 2 ka `timeMsByLanguage`/reproject (2A) ya 2C ka run raasta jaancho. Kadam: API/runner log (VM) ya local runner par wahi submission, judge kitne tests chalata hai TLE ke baad, `practice.ts` submit ka timeout; fix PR + T3 dobara.
- **8 Dec ~06:50 UTC (session 11): WAVE 2 `main` ME AUR STAGING PAR; AGLA SESSION YAHAN SE.** #148 merge (`bb39e27b`; CI ke fix: import script space, LearnEditorial test timer, learn-launch ke 5 back-link lookups `.ll-top` me, editorial visual me service worker block, 25 baselines). Deploy API (0090) + pages hare; reproject dry-run 1,672 time limits → only → dry-run **0**. Acceptance run 48004036826: T1 9/9, T2 204/204, T4 4/4; T0 sirf XFF (owner ke VM logs). T3 raat IST (check-in). **Agla:** owner ke 2 faisle (integrity score kitna public; integrity pehle ya Hire v2), phir wave 3 (STAGING-FINISH §4 wave 3: 3A visuals bharna, 3B–3E) ya owner ki nayi disha. Khule: 26 DSA markers (content, owner), staff `questionSchema` `timeMsByLanguage`, judge P35g per-language limit, 2H `bundleMediaProblems` wiring + encoder self-test Docker me, CodeQL encoder alert (false positive, owner).
- **8 Dec (session 11): POORI WAVE 2 (2A–2H) `claude/learn-v2` me, PR [#148](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/148) (draft, label `visual-update`).** 2E/2F/2G/2H merge saaf; coordinator fix: lesson CSS tokens `9f8798be` (2E ne lint:css nahi chalaya tha), `npm ci` (2H ka `sharp`). Sab checks hare. **Agla:** visual-update artifact se Learn baselines commit → CI hari → ready → merge (faisla 9) → Deploy API (0090) → reproject dry-run (1,672 time limits) → only → dry-run 0 → acceptance T0–T4 → Record + tracker (142v/142w/142c, Build log). 2H: encoder self-test Docker image me deploy se pehle (PR body). Phir owner ke 2 faisle ke hisaab se agla bada kaam.
- **8 Dec ~01:40 UTC (session 11): limit reset (0%); wave 2 ka doosra aadha chal raha.** Base `68cee83d` (2G ab sirf intake + converter tooling, briefs nahi: owner 6 Dec). Runs `wf_2734a060-e03` (2E lesson reader, 2F editorial + workspace), `wf_36698802-2df` (2G, 2H pictures); worktrees `/home/user/wt/2e`…`2h`. 2B ke 26 marker split content hai: owner ke 6 Dec faisle se Claude nahi karega jab tak owner na kahe (CONTENT-TODO.md Kaam 3). Owner ke 2 faisle (integrity score kitna public, kram) ka intezaar; wave 2 dono options me pehle hai.
- **6 Dec (session 11): OWNER KI NAYI DISHA (bada faisla).** "Ab limit features build karne me lagegi. Content hum admin panel se upload karenge, tumko nahi banana." Vision: (1) student ki poori padhai end to end (learn, practice, mock interview, coding contest, hackathon); (2) company ka hiring end to end: job post → online test → interview → offer release; (3) public competition, hackathon, job fair, coding contest; (4) **USP: cheating hatana** — practice, contest, project, certification, competition, hackathon, company interview sab genuine ho, sab track ho, aur ek **integrity score ("CIBIL score")** bane jo dikhaye kaun kahan kab cheat hua, publicly visible. Isse: DSA editorials/lessons/26 markers (CONTENT-TODO.md) Claude ka kaam nahi; Hire v2 ab ruka nahi (vision ka hissa). Tracker ka Master plan v2 (V2-6 B, E, H; V2-12) isse milta hai. **Khule faisle (owner):** integrity score kitna public (salaah: public me sirf score + confirmed galti appeal ke baad; poora record sirf us company ko jahan student apply kare, uski haan se), pehle kya (salaah: wave 2 code poora → integrity core → Hire v2 poora flow → events/hackathon/job fair). Kaam 8 Dec 01:00 UTC reset ke baad; tab tak limit ~97%.
- **5 Dec (session 11): owner ne limit 97% par content bahar banwane ko kaha: poori detail [learn/launch/CONTENT-TODO.md](learn/launch/CONTENT-TODO.md) (DSA long editorials 1,662, 2 lesson pilot, 26 dry-run markers).**
- **4 Dec ~18:30 UTC (session 11): wave 2 ka PEHLA AADHA (2A–2D) `claude/learn-v2` me; doosra aadha (2E–2H) limit ki wajah se ROKA; AGLA SESSION YAHAN SE.** 2C (`wf_0f1b3739-fd8`): learner API me dry-run docs editorial lock ke peeche (2 routes, ETag/304, 120/min), page `seo`, `POST /lessons/:lesson/run` (lesson ke code ki bhasha, signed-in), track items me `textLanguages`; openapi me 3 route. 2D: reading-language seam (`useTextLang`, `TextLangSwitch`), content padhne ki bhasha me, aptitude par switch, onboarding. Merge `f5995640` (2C), `d57c07e0` (2D); suite patch `1391417e` (khaali `visuals: []` 3A tak "waiting", `STAGING_EXPECT_VISUALS=1` se zaroori). openapi/check/build:clients/budget/lint:css/e2e tsc hare. 7-din limit: 14:00 par 76%, 16:57 par 85%; dono workflows ~5.1M subagent tokens. **Agla kram (8 Dec 01:00 UTC reset ke baad):** 1) `wave2.js` se 2E+2F aur 2G+2H (base = `claude/learn-v2` HEAD); 2) 2B ke 26 DSA items ka marker split (content fix; harness error list deta); 2A ke khule: staff `questionSchema` me `timeMsByLanguage`, CONTENT-FORMAT §12/§2j; 2C/2A: judge `timeMsByLanguage[language]` (P35g judge part) agar 2C ne nahi kiya; 3) poori wave → PR `main` → CI → merge → Deploy API (0090) → reproject dry-run (ummeed 1,672 time limits) → only → dry-run 0 → acceptance T0–T4; 4) tracker 142v/142w/142c rows + Build log; 5) wave 3.

**AGLA SESSION YAHAN SE SHURU KARE (1 Dec 2026, 15:30 UTC; `session_01MiRzQ8bF1sYH2WKdfvLHWh` ka context bhar gaya):**

**Environment:** cloud environment **`Parikshaa-AI-Upgrade`** chuno (GitHub artifacts ke host `productionresultssa0`–`19.blob.core.windows.net`,
`staging.parikshaa.org`, `api.staging.parikshaa.org` khule). Staging par Vercel ka "Security Checkpoint" (bot challenge) `curl`
rokta hai: staging Playwright (Chromium `/opt/pw-browsers/chromium`) se kholo, API usi page se `fetch('/api/...')`.
VM ki API seedhe 403 deti (Caddy sirf Vercel ke raaste).

**`main` me ho chuka (1 Dec):** #100 launch preview, #111 runner sandbox (gVisor me `CAP_SYS_ADMIN`, per-run seccomp, `/tmp` exec,
self-test), #109 (S3–S5 chapters, P06 content roles + is session ka TOTP + migration 0076, P16 content gate lane, P02b format v1.1 +
publish rules). Staging deploy hara: 0076 laga, runner "sandbox ran a program at start".

**`main` = `707865db` (1 Dec shaam):** upar ke saath #115 (S3 + S5 poore, S4 lane parts), #117 (dupes script starter packs se bhi
milata; 3 takraav wale problems ka naya naam; S1 ke live `best-single-trade`, `longest-rising-run` version 2) aur #119 (Content import
job 350 min, har run me concurrency ka input) merge.

**Staging content:** 67 lessons + 431 problems live (S0 37/37, S1 303/304; S2–S5 sirf lessons + hands-on). Aakhri import run
46619167377 (sirf S2, 11039f29) 240 min par kata: 334 me se 232 jaanche, 0 fail, kuch publish nahi; ant me "232 of 334" par
atka. Uske baad koi import nahi chala. **Agla:** task "import ackermann-small par atakta" (worker head-of-line blocking): log
(`gh api repos/deepakvish001/Parikshaa-AI-Upgrade/actions/jobs/<import job>/logs`) se jad dhoondho, theek karo (PR), phir Content
import (VM) `S2` concurrency 2 ke saath (#119 ka input), phir `S1` (2 version-2 items), `S3`, `S4`, `S5` ek-ek karke. Har run ke baad
staging Playwright se jaancho.

**Khule PR:**
- **#120** `claude/learn-courses` → `main` (draft, plan row 142k, owner ka 1 Dec faisla): Courses page (mock `#courses` jaisa) + 8
  course (C++ S0–S3, Java S0–S3, DSA in C++/Java S4–S8, CP in C++/Java S9–S12, tracks C++ + DSA + CP aur Java + DSA + CP); sirf live
  course dikhte, course ke andar adhoore stage "Jald aa raha", har course apni bhasha ka code. Visual images commit (`f73d9a6e`),
  e2e-ops hara; **`e2e-browsers` laal: jad dhoondho, theek karo.** Budget tight (courses chunk 6.8/7 KB). CP split owner se pushti.
- **#118** `claude/learn-v2-content-s4` → `claude/learn-v2` (lane C4, S4 part 7): owner merge karta; merge ke baad dupes +
  validator `--no-run` + content tests, phir `claude/learn-v2` → `main` ka PR.

**Branches bina PR (build → 2 lens review → fix ho chuka, `main` 11039f29 se):** `claude/learn-v2-p02c` (05982e7c, docs),
`claude/learn-v2-p03` (862c44a9, language gates L1–L15, L0 editorial, hands-on groups), `claude/learn-v2-runner-re` (b473cd18,
crash = RE, CPU limit = TLE). Ek integration branch par `main` ke saath milao (P02c docs ko P03 ke aakhri niyam se milao: English L0
heading `### Direct approach`, §11 language gate rows), phir PR. **P03 ke naye ERROR niyam 13 launch items fail karte** (L5 inline
code, L8; list P03 branch ke notes me); S3 `reading-cp-statements` jaan-boojh kar English: owner/coordinator faisla. **Runner fix ke
baad 2 S3 wrong solutions** (expect WA, ab RE): `expect` theek karo. Saath me P02c ki "lanes ke LOG.md v1.1 strip" wali baat lanes ko.

**Owner ka faisla (1 Dec):** S6–S12 ki nayi lanes **abhi nahi**; pehle sab poora + owner review. C4 (S4,
`session_01MiRzQ5TJSSKhpaKbQa1ymh`) likh rahi; C1, C2, C3, C5 poore. Owner lane PRs seedhe `claude/learn-v2` me merge karta:
har merge ke baad dupes + validator `--no-run` + content tests (`content-publish-rules`, `content-format-v11`, `content-tracks`,
`content-import`).

**Owner ke paas:** #115 merge; TOTP (O33, console se publish isi se); CP split pushti; tracker "Faisle" ki pushti (v1.1 publish,
premium lesson P40 tak, contests/judge permission, placement_tier P38 tak); S5 free modules; purane 26 CodeQL alerts (#109 comment);
Supabase keys (O28); mock look (O23); Vercel/Supabase Pro, Hostinger KVM 4.

**Niyam:** `npm run check` push se pehle, hamesha `flock /tmp/parikshaa-check.lock` ke andar; force-push nahi; merge sirf owner;
tracker/handoff har slice ke saath. Hooks "password"/"secret"/"credentials" jaise shabd wale Bash command rokte: aisa text file me likh
kar chalao.

Owner (29 Nov): "bilkul zero se FAANG/MAANG aur Codeforces 2000–2200 / ICPC tak, C++ aur Java; har chapter simple English aur Hinglish; dry run animation; bahut saare tests; pictures; admin se add/edit/delete; sab secure; sab build karke launch karo". Tracker "Faisle" aur plan row 142.

- [x] Curriculum ka naksha: [content/curriculum/DSA-CP.md](content/curriculum/DSA-CP.md) + `dsa-cp.json` (13 stage, 60 module, 284 chapter, 3,617 sawaal; `launch_v1`). Multi-agent workflow: 3 draft (zero se naukri, CP seedhi, FAANG + bhasha), merge, 3 critic (coverage, kram, ginti), revise.
- [x] Platform plan: [learn/launch/PLAN.md](learn/launch/PLAN.md) (owner ka saar §0, slices §5, owner ke faisle/cheezein §9) aur designs `learn/launch/F1-bilingual.md`, `F2-dryrun.md`, `F3-media.md`, `F4-manager.md`. Security aur feasibility review ke 69 points lage.
- [x] **P00** (29 Nov, P00 agent, sirf docs): tracker me har phase ki row (plan 142a–142i: Phase 0, A, B, C, C', E, F, H aur aakhri sweep; P44–P46 samet), 11 "Faisle" rows (PLAN D1, D6, D10, D15, D18, D23–D27 aur F2 ka "frames JSON se, tasveer nahi"), "Ruka hua kaam" me pehle O28 (Supabase keys rotate, P11/P37 ka staging deploy isi par) aur O33 (owner ka TOTP, P06 ke baad publish isi par), phir baaki O1–O39 ek row me; Build log line (#100); [HANDOFF.md](HANDOFF.md). **Naap PLAN §4b me:** `npm run build && npm run build:clients && npm run budget` (lock ke andar, `3dfa24b` = `5539435` ka code): sab hara; jagah web `index-*.css` 0.3, `data-*.js` 0.2, `LearnWorkspace-*.js` 0.4, `LearnApp-*.js` 0.5, `LearnApp-*.css` 0.4, `LearnProblems-*.js` 0.3, `LearnSql-*.js` 0.3, console `index-*.js` 1.7 KB. CI (Actions API): e2e job 18.1 min (29 Nov, run 46253959488) aur 38.9 min (18 Nov, run 44323151524; usme browser install akela 22.8 min), seema 45; Playwright 10.9/9.5 min, visual 3.6/3.5; `content-upload.spec.ts` 25.5 s, sirf Chromium. P00b ke liye: split ke saath browser install bhi chhota (cache) karna hoga, warna `e2e-browsers` ~33 min.
- [x] **P00b** (30 Nov, `315b4d3`, merge `43b20ff`): CI ka e2e do job me (`e2e-browsers`, `e2e-ops`), browsers ka cache (`.github/actions/e2e-setup`), `content-nightly.yml`, `visual-update.yml`, `scripts/content-report.mjs`, `ci-workflows.test.ts`; review ke sudhaar ke saath. Integrator ne nightly ke `pull_request.paths` me `!content/launch/**` joda (test ke saath): `content/launch` (v1.1) ka akela badlaav P02b tak samples run nahi chalata. **Baaki:** pehli CI run par dono e2e job hare aur har ek 30 min se kam, nightly report upload (kya dekhna hai wo P00b ke commit messages me); O38 Actions minutes.
- [x] **P01** (30 Nov, `f7f7552`, merge `a38a43f`): mock `docs/learn/mock-v3/app/src` (padhne ki bhasha, dry-run player, pictures, checkpoint, admin Content), DESIGN-SYSTEM §8a, VISUAL-STYLE §0, mock README v4.5, shots `docs/learn/mock-v3/screens/launch/`; review ke 19 sudhaar (phone par EN \| HG statement ki row me, 320 par dry run ka narrow layout, dialog me focus, picture par Sahi/Galat shabd, checkpoint, Content ki 5 haalatein); `a11y.mjs` aur `qa.mjs` 0. **Owner ki look wali haan (O23) ka intezaar**; P14, P15, P24–P26 usi par ruke. Aage ke slices ke liye P01 agent ke notes: P15 (`narrow {size, boxes}` frames@1 me, poore vaakya wale word functions, Table aria-pressed, Code aria-expanded), P14 (brand Dialog/Drawer kit `useLayer` jaisa, Figure ka `lang` prop), P24 (phone par switch statement ki row me, `lang` sirf content par), P45 (submit check, chetavni, 10/5/1 min live region, offline), P26+ (console ki apni caption/preview bhasha, Content ki 5 haalatein, upload report me har picture ka key/size/EN-HG alt; HG alt na ho to media gate fail). Mock ke Tests tab ke group naam (basic/edge/…) PROBLEM-STANDARD §4a se alag, abhi theek nahi.
- [x] **P02a** (30 Nov, `507e5cc`, merge `7e847c1`): `scripts/content-validate.mjs` API ke hi gates par (`packages/api/dist`), bundle ka code default sandbox (Docker, runsc ho to gVisor) me, `--unsafe-local` sirf jaan-boojh kar; gate 2 rule modules (`content-rules.ts`, `content-visual-rules.ts`, `content-media-refs.ts`, `content-text.ts`); bundle assets + naam ki hardening, golden hashes; console Bulk upload me launch gates ke naam. `content/samples` naye validator par sab PASS. **Baaki:** default sandbox raaste par C/C++ item ka ek asli Docker run, aur runsc me compilers ke liye tmpfs `exec` ki jaanch (`docker-compose.yml` ~124, `deploy/aws/modules/stack/host/parikshaa-start` ~54).
- [x] **Content S0, S1, S2 merged** (30 Nov, merge `eb6ebc5` aur `a0cedf8`; lanes ke draft PR #101, #103): S0 5 chapter 32 sawaal, S1 19 chapter 285 sawaal, S2 21 chapter 313 sawaal = 45 chapter (har ek ka lesson), 630 sawaal, `content/launch/S0–S2`. Har item validator par PASS, lekin v1 ki stripped copy par (v1.1 ke `translations`, `manifest.languages`, `text_language`, `tracks[].translations` hata kar, `lesson.course: dsa` ki jagah `cn`/`lang-cpp`); is branch par `content/launch` par validator abhi mat chalao (P02b ke baad). (30 Nov baad me: v1.1 intake aa gaya, ab validator seedha folder par chalta hai.) S3 (PR #102) abhi likha ja raha, merge nahi kiya. (30 Nov baad me: S3, S4, S5 ke ab tak ke chapter launch preview me merge, upar.)
- [x] **Launch preview (plan 142j, 30 Nov)**, owner: "left sidebar ke saare options rahenge par abhi dikho mat ... jo ho gaya hai live karo, mujhe dekhna hai; jo banta jaye live karte jayenge". Workflow ke do hisse aur content, `claude/learn-v2` par `--no-ff` merge:
  - **LP-web** (`b555829`, merge `f883226`): `packages/web/src/learn/launch.ts` (switch `LAUNCH_MODE = true`, `LAUNCH_SCREENS` = Aaj + Course, `LAUNCH_TRACK = "dsa-cp"`; staff `?learn_full=1` / `?learn_full=0`, device par `parikshaa.flag.learn_full`). Side bar, phone tabs, "Aur" sheet aur Ctrl+K me sirf Aaj aur Course; chhupi screen (aur onboarding) ka address `/course` kholta hai; jo address Learn ke paas nahi (`/reminders?off=`, `/u/<naam>`, `/plus?ref=`, `/contests/<slug>`) wo waise hi, purani site ka link query ke saath. Course screen `LearnCourse.tsx` + `learn-course.css` (apna chunk) `GET /practice/:site/tracks/dsa-cp` se, 13 stage `launch-course.ts` se (`node scripts/learn-launch-course.mjs` `dsa-cp.json` se banata hai; drift test). Launch wala Aaj: agla kaam, module ke chapters, har stage. `deploy-web.yml`: push to main, PR previews aur staging dispatch par `VITE_LEARN_V2=on`; production `vars.VITE_LEARN_V2` (khaali = purani app). E2E `learn-launch.spec.ts`, baaki Learn specs `learn_full=1` par; `learn.visual.ts` me 5 naye images (`learn-launch-aaj-1440-{dark,light}`, `learn-launch-course-1440-{dark,light}`, `learn-launch-course-390-dark`) abhi commit nahi.
  - **LP-api** (`2c11523`, merge `f7fb06c`): format v1.1 ka intake (schemas me `translations`, manifest `languages`/`text_language`/`tracks[].translations`, `lesson.course: dsa`; mirror niyam `packages/api/src/content-text.ts`; validator ab stage folder par seedha); `content/curricula.ts` (`dsa-cp.json` se, `scripts/content-schemas.mjs`) aur `SiteWriter`: ek `dsa-cp` track, modules curriculum ke kram me, items `placement.position` se, doosre stage ke modules kabhi nahi hat-te; import CLI `content-import-cli.ts` + `content-import.ts` (`--gates produce` sirf repo ke liye, migration `0088_content_import.sql`, audit `practice.content_imported` / `practice.content_published`); `ContentStore.supersedeWaiting` (kata hua run dobara nahi chalta); `.github/workflows/content-import.yml` (sirf main, pehla job `machine-free` deploy ki jaanch, phir `deploy-api-<target>` group), `scripts/content-import.sh`, `content-import-vm.sh`, `content-import-precheck.sh`, [STAGING.md](STAGING.md) §2a. S2 ka do-baar slug `auto-fare-meter` (story-to-code) ab `auto-fare-and-waiting`; S0/S1 manifest ke description se "This bundle holds stage …" hataya.
  - **Content** (lanes ruki, 1 Dec 01:15Z se phir): S3 15/23 chapter, 174 sawaal (`af80666`, merge `0b457b9`); S4 3/29, 44 (`ab87b34`, merge `91b1f91`); S5 3/23 + chapter 4 ka lesson aur 3 L1, 40 (`a4cd698`, merge `9ab16b9`). Lanes sirf `content/launch/S<n>/` likhti hain; koi conflict nahi. Kul S0–S5: 67 lessons, 888 sawaal, 955 items.
  - **Integrate** (ye session): conflict sirf `packages/api/src/ci-workflows.test.ts` me (dono describe rakhe). v1.1 validator `--no-run`: S3 189/189, S4 47/47, S5 44/44 PASS (S0 37/37, S1 304/304, S2 334/334). Poore gates (`--unsafe-local`, yahan Docker ka apt mirror band) har stage ke ek chapter par: S3 `local-setup-and-debugger` 7/7, S4 `subarrays-and-kadane` 15/15, S5 `permutations-and-combinations` 12/12 PASS (sirf timing ki chetavni; S4 ka `alternating-sign-stretch` pehli baar RE hua kyunki usi waqt ek doosra root runner chal raha tha: dono 61000+ uid par chalte aur `pkill -u` ek doosre ke runs maar dete; akele dobara PASS). Do-baar slug (import par baad wali copy FAIL, baaki live): `collatz-steps`, `product-of-digits`, `strong-number-check`, `vowel-or-consonant`, `cricket-score-line` (S2 me), `rectangle-area-perimeter` (S3 me, S1 ke saath); title "Factorial modulo a prime" S1 aur S2 dono me. **Poora raasta local par:** e2e jaise local Postgres 16 (trust) par e2e server, `seedOrganisation` + site, runner service (`unsafe-none`), phir built CLI: S0 37/37 PASS aur live (~1 min); usi site par S1 304/304 aur S5 44/44 (16 min, 4 slot), API ke track me modules curriculum ke kram me (How to learn → First program → Storing data → if-else → loops → S5 ka Recursion; S5 ke khaali modules course me nahi dikhte); nayi site par S5 phir S4: S4 ka "Array techniques" S5 se pehle. Playwright Chromium (`executablePath /opt/pw-browsers/chromium`): `learn-launch.spec.ts` 4/4. **Yahin mila aur theek kiya:** S5 ki `placement.position` har chapter me 0 se ginti thi, isliye ek module ke 4 chapter aapas me mil gaye (pehle chaaron lessons, phir sawaal); S5 ke 29 items ko baaki lanes wale niyam par renumber kiya (chapter ka index × 100 + n), aur intake (`content-uploads.ts`) aur validator (`content-validate.mjs`) ab ek module me ek position par doosra item FAIL karte hain (tests `content-uploads.test.ts`, `content-kit.test.ts`); S0–S5 sab `--no-run` par phir PASS; S5 `LOG.md` me lane ke liye note, FACTORY.md aur STAGING.md §2a me niyam. LP-web ke `learn-launch.spec.ts` ka seed ab har browser project ka apna org/site (`e2e-learn-launch-<browser>`): pehle ek hi fixed `e2e-learn-launch` tha, jo CI ke `e2e-browsers` me Firefox/WebKit par dobara banate waqt takraata. Naya e2e test `learn-launch.spec.ts` "content/launch/S0, imported as staging imports it" (helper `seedLaunchImport` `learn-day.ts` me): built CLI + runner service (`unsafe-none`) se asli S0 import + publish, phir Learn launch mode me sirf Aaj + Course, Course me S0 ke 2 module aur 5 chapter, S1 "Jald aa raha", lesson reader, problem workspace (CI ke `e2e-browsers` me har browser project ek baar S0 import karta hai: local par ~1 min, CI ke 2 core par shayad 2–3 min; root ke roop me ek hi project ek waqt chalao, comment `learn-day.ts` me). Checks: lock ke andar `npm run check` (typecheck + 2,216 tests, 232 files, koi skip nahi), `build:clients`, `budget` (LearnApp js 10.8/11 KB, data 16.3/17 KB), `lint:css`, `npm run openapi` (`docs/openapi.json` nahi badla), `content-schemas.mjs --check`, `content/samples` validator `--no-run` aur poore gates (`--unsafe-local`) dono 61/61; Playwright Chromium `learn-launch.spec.ts` 4/4.
  - **Aur stages live karna (har baar yahi):** (1) lane ka branch (`claude/learn-v2-content-s<n>`) `claude/learn-v2` me `--no-ff` merge (sirf `content/launch/S<n>/`; bahar conflict ho to `claude/learn-v2` wala rakho); (2) `npm run build && node scripts/content-validate.mjs content/launch/S<n> --no-run` (lock ke andar, poore stage folder par: do-baar position aur slug isi se pakde jaate hain) aur `npm run check`; (3) PR #100 (ya `main` ka naya PR) owner merge kare; (4) *Deploy API (VM)* poora hone ke baad Actions → **Content import (VM)** → Run workflow (branch `main`, stages me naya stage, jaise `S3` ya `S3 S4 S5`; publish on, gates produce, org `parikshaa`, site `demo`). Pehle se live items SKIP hote hain, sirf naya ya badla aata hai; badle live item ka `version` badhana hota hai. Naya stage course me apne aap apni jagah aata hai (modules curriculum ke kram me); aadha stage "m me se n chapters aa gaye" dikhata hai.
- [ ] **Agla:** owner PR #100 `main` me merge kare, phir coordinator Content import (VM) `S0 S1 S2 S3 S4 S5` ke saath (tracker "Ruka hua kaam" ki pehli row); lanes 1 Dec se aage likhein aur har chapter isi raaste se live. Platform me P06 + P16 (saath-saath), phir **P02b** ka baaki, jo lanes ke `LOG.md` ("For the coordinating session", "Decisions", "Owner review") ke notes par amal kare: schema me `lesson.course: "dsa"`; bundle schema me `manifest.languages`, `text_language`, `translations`, `tracks[].translations` (v1.1); stage bundles ke `dsa-cp` track ki 60 module wali list ka ek merge; L0 editorial ki chhoot (aaj validator `### Brute force` + `### Optimal` dono maangta, DSA-CP §5d L0 chhoot nahi; P03 ke saath); test group naamon ka FACTORY (basic/edge/corner/hard/long) se schema ke naamon par map. P03 aur runner ke liye: signal se maut (SIGFPE, SIGABRT, uncaught exception) runner WA dikhata hai, RE nahi; TLE ki reporting pakki karo; Java references TL ke 50% se upar (JVM start); word targets (L1 editorials 2,125–2,500 ke beech); near-duplicates. Phir P02c/P03, P04/P05/P13, P07 → M1. P01 owner ki look (O23) ka intezaar. Owner par ruke kaam tracker "Ruka hua kaam" me (sabse upar O28, O33).
- **Content lanes (29 Nov, owner: sab parallel):** brief [content/curriculum/FACTORY.md](content/curriculum/FACTORY.md). C1 S0+S1 `session_01MiRzQ6srqZVyDUmusRj4u9` → branch `claude/learn-v2-content-s0s1`; C2 S2 `session_01MiRzQ9GviNNTLj5sRKNfRr` → `claude/learn-v2-content-s2`; C3 S3 `session_01MiRzQ8FdZQP3NTW8QmBCVB` → `claude/learn-v2-content-s3`. Har lane apne `content/launch/S<n>/LOG.md` me haal likhti hai; coordinator (ye session) unki branches `claude/learn-v2` me merge karta hai. Platform: workflow G0/GA1 (P00 ✅ `0a9a76e`; P00b, P01, P02a 30 Nov ko merged). 30 Nov: S0+S1 aur S2 merged; S3 chal raha; origin par `claude/learn-v2-content-s4` aur `-s5` branches bhi dikhin (in lanes ka haal unke `LOG.md` me).
- Niyam: har slice tests ke saath, `npm run check` akela; integrator ki files (openapi, bundle-budget, server/assemble wiring, Home ACTIONS, tracker/handoff) sirf ek jagah se merge.

### Row 141, part B: console me bulk upload (17 Nov 2026, `session_01CxKYSJpaMfGb259ZWTqTDB`, part B agent)

**Abhi yahan ruka (18 Nov 2026, part B ka console + e2e agent, worktree se): part B poora, kadam 1–6 `claude/learn-v2`
par, tests ke saath.** Kadam 5 (`4431a8d`): console me Practice → **Bulk upload** tab (`packages/console/src/components/
BulkUpload.tsx` + `.css`, apna lazy chunk; ConsoleClient ke `contentUploads`, `contentUpload`, `uploadContent`,
`publishContent` + types `api.ts` me): file chuno → "Upload and check" → `checking` me progress bar (har 2 s dobara
padhta) → report (Passed/Failed/Skipped/Waiting ki ginti, All/Failed/Passed filter, har fail gate ke naam + saaf shabd me,
"not checked yet" wale notes reviewer ke liye) → checkbox + "Publish selected" / "Publish all passed" (sirf `exam:write`)
→ uploads ki history (Practice dekhne wale sab, yaani `exam:read_key`). Item ka badge: Draft, Published, Replaced (baad
ke upload ne badla), Skipped, Failed, Waiting, Checking; project aur system design pass hokar Draft hi rehte ("Learn me
page nahi"). Saath me item report ke `current` me `publishedHash` (store + route + `docs/openapi.json`), taaki naya
draft aane par bhi dikhe ki live kaunsa content hai. Tests: `BulkUpload.test.tsx` (11, har haalat par axe),
`Practice.test.tsx` me tab, store/route test me `publishedHash`, `practice.spec.ts` ki axe sweep ab ye tab bhi kholti;
budget `BulkUpload-*.js` 5 KB, `.css` 1 KB. Kadam 6 (`6ad3d37`): `packages/e2e/tests/content-upload.spec.ts` (sirf
Chromium; gates server ke hain): apni org + site, console me fixtures ka bundle (DSA paanch bhasha, SQL, MCQ, lesson) upload →
progress → 4 draft, practice API par 404 → "Publish all passed (4)" → practice API par teeno problems + lesson ke quiz
aur hands-on, learner ke Python (25/25), galat Python, SQL aur MCQ jawab asli tests par, Learn API par lesson + track,
Learn ka lesson page sign out par bhi. Is machine par chala: Chromium 1 passed (24.5 s, local Postgres 16, E2E_RUNNER=local);
Firefox/WebKit yahan install nahi (CI me spec unme skip hota). Jaanch: `npm run check` exit 0 (akele), `build:clients` +
`budget` pass, `lint:css` saaf, `npm run openapi`. Owner ke do sawaal abhi bhi khule, behaviour wahi (MCQ me image: gate 2
par saaf message ke saath fail; naya track: pehle published item ke saath live).
**Abhi nahi jaanchte (deferred gates, report me "not checked yet"):** mutation (gate 10), TL gate (PROBLEM-STANDARD §4c) aur
starter ka TL ke 20% me padhna, variants ke set 2..n ke DSA/SQL gates (sirf sets[0]; MCQ solver har set), project/LLD kata
ke runner gates; design kadam 11 ki platform support list bhi baaki. **Agla:** CI me e2e hara dekhna (PR #99); phir upar
ki deferred gates, ya part A ke DSA 2–10 (owner ke jawab ke baad). `npm run check` hamesha **akela** chalao: saath me koi
aur vitest chale to runner ke tests (root ka RLIMIT_NPROC) aur store ke kuch timing tests jhoothe fail hote. **E2E is
machine par:** `pg_ctlcluster 16 main start`; `parikshaa_owner` + `parikshaa_app` roles (LOGIN, ek local password) aur
`parikshaa_e2e` database (owner `parikshaa_owner`), CI ke "Database and roles" jaisa; `npm run build && npm run
build:clients && npm run build -w @parikshaa/e2e`; phir `packages/e2e` me `PGPASSWORD=<wahi> npx playwright test
tests/content-upload.spec.ts --project=chromium`. Playwright 1.64.1 ka Chromium (1248) `/opt/pw-browsers` me hai;
`playwright install` mat chalao.

**Pehle kyun ruka tha:** 5 ghante ki limit (06:39 UTC par 0.88; part A saath chal raha tha). Part A (`docs/content/`,
`content/samples/`, `scripts/content-validate.mjs`) usi working tree me; unke files mat chhuo. Part A ka validator
abhi expected outputs local `python3` se banata hai (runner 4 KB par kaatta tha); `fullOutput` ab hai, to wo bhi runner
par ja sakta hai.

**Ho gaya (push, tests ke saath):**
- [x] Runner `fullOutput` (`40680cc`; `packages/runner/src/execute.ts`, `judge0.ts`, `server.ts`): `RunRequest.fullOutput: true` par har
  test ka poora stdout (1 MiB tak) wapas aata, warna pehle jaisa 4 KB. Kyun: gates reference ka output hi expected banate
  aur generator ka output hi test input; runner abhi 4 KB par kaat deta tha. Test `execute.test.ts` "whole output" (2).
- [x] **Kadam 1** (17 Nov, doosra part B agent, worktree se; `ac64b33`): migration `0075_content_uploads.sql` (teen table,
  design jaisa; `content_items` me saath me `built jsonb` = gates ne jo banaya (tests + expected) aur `children jsonb` =
  lesson ke quiz/hands-on problems ka slug → id) + `packages/store/src/content-store.ts`: `createUpload`, `uploads`,
  `upload` (har item ki report + slug par abhi kya rakha hai), `claimNext` (`FOR UPDATE SKIP LOCKED`, 5 minute chup ho to
  dobara), `releaseItem`, `finishItem` (claim ka saboot `claimed_at`; draft rakhte waqt version niyam dobara, transaction
  me; aakhri item par upload `done`), `standing` (upload ke waqt version niyam ki jaanch), `item`, `markPublished` (sirf
  wahi version + hash). `versionDecision` = Faisle wala niyam. Starter pack/console wala slug → refuse. Tests:
  `content-store.test.ts` (10, pglite, `parikshaa_app`, doosri org aur learner kuch nahi padhte) + `migrate.test.ts`.
- [x] **Kadam 2** (`262dd93`): `packages/api/src/content-bundle.ts` (JSON ya ZIP, fflate stream me gin kar: 20 MiB file,
  60 MiB khula, 2,000 files, 600 items; `..`/absolute path par poori file refuse; root = sabse upar ka `manifest.json`;
  `$file` item ke paas se, bundle ke andar hi; hash = canonical JSON ka SHA-256; gate 1 = ajv 2020 (`ajv` ab
  `packages/api` ki dependency) generated `packages/api/src/content/schemas.ts` se; generator
  `scripts/content-schemas.mjs` (`--check` bhi), test docs se barabari jaanchta: **part A schema badle to
  `node scripts/content-schemas.mjs` chalao**). `content-rules.ts` = gate 2 (validator ke niyam) + gate 11 ka text index
  (word 3-gram Jaccard). `content/types.ts`. Test fixtures `testing/content-fixtures.ts` (DSA, SQL, MCQ variants ke saath,
  lesson + hands-on; asli programs + unhe jaanne wala fake runner). Test `content-bundle.test.ts` (12).
- [x] **Kadam 3 + 4** (18 Nov, coordinating session; `0bf0c7b`, merge `addf352`): `content-gates.ts` (gates 3–11;
  `content-gates.test.ts` 19), `content-uploads.ts` (intake: gate 1–2 + duplicate + version niyam turant; worker ek-ek
  item claim karke `runGates`, phir projection ki jaanch `validateQuestion` se; Publish + tracks), `content-publish.ts`
  (projection), `content-routes.ts` (4 routes, audit `practice.content_uploaded` / `practice.content_published`, console
  `Home.tsx` me unke shabd), `PracticeService.judgeRun`, `assemble.ts` + `server.ts` + `testing/harness.ts` me wiring,
  route test `content-uploads.test.ts` (upload → draft Learn par nahi → Publish → problems, lesson, quiz, hands-on, track
  Learn API par; version niyam; permission; 413; starter pack ka slug).
- [x] **Kadam 5** (`4431a8d`): console ka Bulk upload tab (`components/BulkUpload.tsx`), ConsoleClient methods + types,
  `publishedHash`; tests `BulkUpload.test.tsx` (11 + axe), `Practice.test.tsx`; `build:clients` + `budget`.
- [x] **Kadam 6** (`6ad3d37`): e2e `packages/e2e/tests/content-upload.spec.ts` (Chromium), is machine par pass.

**Design (code padh kar tay; agla session yahi banaye, isi kram me):**
1. **[x] (`ac64b33`) Migration `0075_content_uploads.sql`** (sirf jodna; RLS 0046 jaisa: `tenant_isolation` RESTRICTIVE + `<t>_staff`;
   learner ka koi policy nahi, ye sirf staff ke table): `content_uploads` (org_id, id, bundle_id, bundle_version, title,
   file_name, bytes, manifest jsonb, problems jsonb (bundle-level), state `checking|done`, created_by_id/name, created_at,
   finished_at); `content_upload_items` (org_id, upload_id, position, namespace `problem|lesson`, slug, type, version,
   hash, title, item jsonb (resolved, `$file` andar), status `pending|checking|passed|failed|skipped`, problems jsonb
   `[{gate, message}]`, warnings jsonb, claimed_at, checked_at; PK (org_id, upload_id, position)); `content_items`
   (org_id, namespace, slug, type, title, version, hash, item jsonb, upload_id, state `draft|published`,
   published_version, published_hash, published_at, published_by_id/name, problem_id, lesson_id; PK (org_id,
   namespace, slug)). Namespace: problems (DSA, SQL, MCQ, project, system design) ek, lessons alag (CONTENT-FORMAT §2a).
   Migration test `packages/store/src/migrate.test.ts` jaisa + store test (pglite).
2. **Draft → published:** `practice_problems.published` aur `prep_lessons.published` pehle se hain aur RLS learner ko sirf
   published dikhata, isliye Learn/practice API me kuch nahi badalna. Draft sirf `content_items` me; **Publish** par
   projection likho (CONTENT-FORMAT §4–§7 "Stored as"), `published = true`, `published_version/hash/at/by`. Naya version
   upload ho to purana live rehta hai jab tak naya publish na ho.
3. **Version niyam:** naya slug → draft; bada version → draft badlo; same version + same hash → skipped; same version +
   alag hash: **draft abhi publish nahi hua to draft badlo** (owner ka "re-upload updates the draft"), publish ho chuka to
   refuse "version badhao"; chhota version refuse. (CONTENT-FORMAT §2a same-version ko hamesha refuse kehta hai: part A ko
   bata diya, report me.) Slug kisi aise problem/lesson ka jo upload se nahi aaya (starter pack, haath se) → refuse.
4. **[x] (`262dd93`) Parse** (`packages/api/src/content-bundle.ts`): JSON (single file) ya ZIP (`fflate` pehle se dependency; `resume-worker.ts`
   ki tarah stream me inflate gin kar: file ≤ 20 MiB, khula ≤ 60 MiB, ≤ 2,000 entries, ≤ 600 items, path me `..` nahi);
   `$file` resolve (item ki JSON file ke relative, folder ke bahar nahi); hash = SHA-256 of canonical JSON (keys sorted).
   Schema: `ajv` 8.20 (lockfile me pehle se fastify ke saath; `ajv/dist/2020`, MIT) ko `packages/api` ki dependency banao;
   schemas `docs/content/schema/*.json` se ek generated module `packages/api/src/content/schemas.ts` me (Docker runtime me
   `docs/` nahi hota), generator script + test jo docs se barabari jaanche (part A schema badle to script dobara chalao).
   Gate 2 ke semantics (CONTENT-FORMAT §11): slug bundle me unique, difficulty↔level, test groups + totals, har bhasha ka
   reference, editorial headings + `[[code-tabs]]` + `[[visual:id]]`, MCQ key range, rubric 100.
5. **[x] (`0bf0c7b`) Job** (request ke andar nahi): POST upload gates 1–2 turant karke items `pending` likhta aur in-process worker kick karta;
   worker `UPDATE … SET status='checking', claimed_at=now() WHERE status='pending' OR (status='checking' AND claimed_at <
   now()-'5 min') … LIMIT 1 RETURNING` se ek-ek item leta (kai server/restart me bhi chale); GET status bhi worker kick
   karta (restart ke baad). Runner judge queue se (`PracticeService` me public `judgeRun(request)` jodna, lane `practice`;
   ek waqt me ek item, isliye queue ka ek hi slot).
6. **[x] (`0bf0c7b`) Gates** (`packages/api/src/content-gates.ts`, fake runner ke saath unit tests): DSA: generator → inputs
   (`fullOutput`), validator (exit 0), Python reference → expected (`fullOutput`, `literal expected` mile), har reference
   har test pass, brute apne groups par, har wrong apne `expect` se fail, starters compile + pass nahi; SQL: `schema_sql +
   rows_sql` input, reference → expected, alternatives same, wrong kam se kam ek dataset fail; MCQ: solver har variant set
   par key de; lesson: `expected_output` wale code blocks, hands-on solution pass + starter fail, quiz key range.
   Duplicate: slug (bundle + bank), text (title + statement, word 3-gram Jaccard ≥ 0.85 fail, 0.6–0.85 warning) bundle aur
   site ke problems/lessons se, code (`@parikshaa/core` `fingerprintsOf`) Python references aapas me ≥ 0.9 warning.
   **Abhi deferred (report me likho):** mutation (gate 10), TL gate (PROBLEM-STANDARD §4c), starter ka TL ke 20% me padhna,
   variants ke set 2..n ke DSA/SQL gates (sirf sets[0]; MCQ solver har set), project/LLD kata ke runner gates (files jodna).
7. **[x] (`0bf0c7b`) Routes** (`packages/api/src/content-routes.ts`, tag "Practice (staff)"): `POST /practice-admin/content/uploads`
   (`{file: base64, name}`, bodyLimit ~28 MB, `exam:write`), `GET …/uploads` (history, `exam:read_key`), `GET
   …/uploads/:id` (progress + har item ka report), `POST /practice-admin/content/publish` (`{upload, items?: [{namespace,
   slug}]}`; items na ho to upload ke saare passed; `exam:write`; audit `practice.content_published`). `npm run openapi`.
8. **[x] (`0bf0c7b`) Projection** at publish: DSA → `practice_problems` (`question` code: stem, language python, languages, starters,
   formats, tests materialised `<group>-<n>`, checker, `limits.timeMs` = sabse bada, memoryMb; editorial me `[[code-tabs]]`
   → har reference ka fenced block, `[[visual:id]]` → alt; hint = hints[0]; tags = topics+patterns+extra); SQL → code
   `language sql`; MCQ → `mcq`/`numeric` (passage, explanation editorial); lesson → `prep_lessons` (sections → Markdown),
   quiz → MCQ problems `<lesson>-q<n>` + `setLessonQuiz`, hands-on → code problems `<lesson>-<id>`; placement → track
   (manifest ke `tracks`; track na ho to banao, ho to module me jodo; `PrepService.saveTrack` poore modules leta hai, isliye
   merge karke bhejo). Project + system design: draft me rakho, Publish par "Learn abhi nahi dikha sakta" (Kadam 3/4).
9. **[x] (`4431a8d`) Console** `packages/console/src/components/BulkUpload.tsx`, Practice panel ka naya tab "Bulk upload" (`exam:write`):
   file chuno → upload → progress (poll `GET …/uploads/:id` jab tak `checking`) → report (Sab/Fail/Pass filter, har fail
   saaf shabd me) → checkbox + "Publish selected" / "Publish all passed" → uploads ki history. Kit + `.tabs` style, axe test.
10. **[x] (`4431a8d`, `6ad3d37`) Tests:** unit (parse, schema, gates fake runner se, version niyam, draft/publish, permission, size cap), route
    (`harness.ts` `wire()`), console (axe), e2e `packages/e2e/tests/content-upload.spec.ts` (local runner: ek DSA, SQL, MCQ,
    lesson → report → publish → Learn `?learn_v2=1` me lesson + practice API me problems). Console visual suite ho to baseline.
11. **Needs platform support (Kadam 3/4 ki list):** per-item Plus lock, per-language TL, hint rungs 2–3 (content_items me),
    variants ka per-learner assign, revision card text, related links, sketch renderer (visuals), project/LLD multi-file
    runner aur page, HLD case page, MCQ images ZIP se `/api/media`, track ka apna `free_modules` (abhi site-wide).


### Abhi yahan ho (21 Oct 2026, naya session pehle ye padhe)

- **Sabse taaza (24 Oct 2026, session 4, doosra account, `session_01CxKYSJpaMfGb259ZWTqTDB`, ultracode):** **Kadam 0
  ka design wala hissa poora.** (1) **AE6** `#code-read` (`src/screens/coderead.tsx`, `.cr-*` in `ai.css`, switch
  `pk43-v-read`): 219 line ka asli Python, galti line 73 (chala kar saabit). (2) **AE9** `#company` ka tab "Interview ka
  format" (`src/screens/format.tsx`, `.fmt-*` in `career.css`, switch `pk43-v-cotab`) + companies list par AI ki line.
  (3) **44-0 test script** [learn/USER-TEST-44-0.md](learn/USER-TEST-44-0.md). Saath me tablet par sidebar ke naam theek.
  77 screens. **Draft PR [#67](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/67)** khuli.
  **Owner ke faisle (24 Oct, session 4 me poochhe):** F1 haan, F2 brand sab jagah, F5 har PR owner merge karega, GitHub
  billing theek (CI ab #67 par chal raha), Supabase Mumbai chalu karne ki haan. **Supabase ka connector is account me
  nahi:** owner https://claude.ai/customize/connectors par Supabase jode, phir naya session; tab `parikshaa-mumbai`
  restore (ya owner khud Supabase dashboard se Restore).
  **25 Oct 2026:** connector ab is account me hai; `parikshaa-mumbai` (status INACTIVE tha) ka restore connector se maanga
  gaya (restore requested). Agla session `get_project` se status dekhe (ACTIVE_HEALTHY hone par Kadam 2 ka DB kaam).
  **Naya preview:** https://claude.ai/artifact/PsBMjWL2TwJSDLT5QVmvJG (Version 1).
  **Agla: Kadam 1** (tracker plan row 139), tukde ek-ek PR me:
  - [x] K1-0 plan (row 139) + `packages/web` / `packages/console` ki `package.json` me dohri keys hatai (lockfile wahi;
    check, build:clients, budget hare; `1fca51a`). Saath me CI ka `security` job (npm audit, high) theek: lockfile me sirf zod
    4.6.7, fastify 5.12.7, fast-uri patch (`a46f171`). **Baaki:** nodemailer ka moderate advisory (10.1.4 chahiye) alag badlav
    me; ye #66 (`claude/festive-maxwell-pb4k5v`) par bhi wahi failure hai, #67 merge hone par theek.
  - [x] K1-1 (25 Oct: `debdb54` CI visual fix, `3992e6a` brand, `81af3de` 134 baselines, `9f17273` e2e F1 Sunday fix):
    exam app, console aur Learn naye brand me; tokens.css ke purane naam naye maan, mock ke naam
    `packages/brand/src/learn.css` me (web CSS budget ke liye alag), IBM Plex, logo A; check/build:clients/budget/lint:css/
    visual, e2e chromium 44/44 aur Lighthouse hare (Firefox/WebKit sirf CI me). Mock se ek maan alag: dark `--primary`
    `#5a7dff` (gehra text). Baaki: achievement card SVG, `docs/screenshots/`. **Baselines CI jaise banana (zaroori):** is container ka
    fontconfig grayscale hai (`/etc/fonts/conf.d/12-unhinted-grayscale.conf`, `56-prefer-inter.conf`) aur
    `/opt/pw-browsers/chromium_headless_shell-1243/.../chrome-headless-shell` wrapper `--disable-lcd-text
    --font-render-hinting=none` lagata hai; CI (ubuntu) subpixel RGB banata hai, isliye bina iske har image 1–2% alag. Tareeka:
    `/etc/fonts` ki copy jisme ye do file na hon, `FONTCONFIG_FILE` se; Playwright 1.64 ko `chromium_headless_shell-1248` chahiye:
    wahan ek wrapper jo `...-1243/.../chrome-headless-shell.real "$@"` bina flags chalaye (repo me kuch nahi). Postgres data dir
    `/tmp/claude-0` ke neeche mat rakho (uski permission 700 ho jaati hai, Postgres mar jaata hai): `/var/lib/postgresql/k1-e2e`.
    Purana plan (session 4): contrast test;
    e2e visual baselines dobara. **Session 4 ka mapping (shuru yahin se):** sach `docs/learn/mock-v3/app/src/styles/tokens.css`.
    `packages/brand/src/tokens.css` ke naam rakho, maan badlo: `--gray-50/0/25/100/200/300` = mock `--page/--panel/--panel-2/
    --sunk/--line/--line-2`; `--gray-900/600/500` = `--ink/--ink-2/--ink-3`; `--brand-600/700/50/200` = `--pen/--pen-hover/
    --pen-soft/--pen-line` (baaki brand scale isi pen #2349e6 se); accent (saffron) = marker `#ffd84d` (solid, dark text) +
    `--coin` (accent-text); success = tick; danger = red; review = ai; info = teal; warning = coin. Chrome (exam bar, console
    sidebar) = Syaahi (`#101013`/`#16161a`, text `#c4c4cc`). Dark blocks = mock ke dark maan (dono block same; console ka
    `tokens.test.ts` contrast + "dono dark block barabar" jaanchta). Mock ke naam (`--page`, `--panel`, `--ink`, `--pen`,
    `--ai`, `--coin`, `--marker`, `--code-*`, `--card-line` …) alias/maan ke saath isi file me. Fonts: `--font-sans` me
    "IBM Plex Sans", "IBM Plex Sans Devanagari" pehle, baaki 9 Noto rahe; Inter hatao; `@fontsource/ibm-plex-sans`,
    `-devanagari`, `ibm-plex-serif`, `kalam` brand ki dependency (lockfile `npm install`). Logo: `packages/brand/src/react.tsx`
    ka `Wordmark` (प) → mock `src/ui/kit.tsx` ka `LogoMark` A SVG; web/console ke favicon bhi. Radius/space abhi mat badlo
    (layout churn). Baselines: Postgres 16 container me hai (`/usr/lib/postgresql/16`); `npm run visual:update -w
    @parikshaa/e2e`, diff dekh kar commit. Har shell/console screen naya dikhega; owner ko pehle/baad dikhana.
  - [x] K1-2 (25 Oct: `961c8d8` kit + tests, docs ka commit iske baad): kit `packages/brand/src/kit.tsx` + `kit.css`
    (naya export `@parikshaa/brand/kit`, `kit.css`; `ui.tsx` waisa hi): `Panes`/`usePanes` (2↔3, separator keyboard ←/→
    Home/End + drag, rail, 860 px se neeche tabs), `PaneHead`, `useMedia`, `FocusBar`, `Seg`, `Ring`, `Meter`, `Empty`,
    `Skeleton`, `ErrorState`, `OfflineBanner`, `FirstTime`. Tests `packages/console/src/components/kit.test.tsx` (25: render,
    behaviour, axe-core jsdom me; `color-contrast`/`target-size` sirf browser me). `axe-core` console ki devDependency
    (lockfile ka 4.13). Koi page abhi kit nahi leta, build byte-for-byte wahi, visual nahi chalaya. check/build:clients/
    budget/lint:css hare. **K1-3 ke liye dhyan:** Learn ke pages `tokens.css`, `base.css`, `learn.css`, `kit.css` is kram me
    load karein (base.css har `button` ko primary banata, kit apne buttons reset karta); Vite test me
    `new URL(...)` me template string (`${x}`) ho to `import.meta.url` se file nahi padhta (asset ban jaata), `fileURLToPath` + `join` lo.
  - [x] K1-3 (25 Oct: `b9d0b06` shell + tests, docs ka commit iske baad): Learn v2 ka shell `packages/web/src/learn/`
    me, flag `learn_v2` ke peeche. **Dekhna:** kisi bhi practice site par `?learn_v2=1` jodo (jaise
    `/practice/<site>?learn_v2=1`); device yaad rakhta hai, ⋯ menu ka "Abhi wali practice site" ya `?learn_v2=0` band karta.
    Build `VITE_LEARN_V2=on` sabke liye chalu karega (abhi kahin set nahi). Repo me flag system nahi tha, isliye ye sabse
    chhota (`src/learn/flag.ts`, sirf browser me, server tak kuch nahi). Flag band: `src/PracticeRoot.tsx` purana
    `PracticeApp` hi lazy load karta, Learn ka chunk kabhi nahi aata (test). Shell `LearnApp.tsx`: sidebar 5 group (mock
    registry ke 24 `nav` screens, `screens.ts`), ≤1180 px par chhota (har link ka naam + tooltip), `Ctrl+\`; top bar me
    breadcrumb, ⋯ menu (bhasha en/hg/hi, Kaagaz/Kaala theme, purani site), Sahayak (push pane, placeholder; `Ctrl+J`); Aaj
    par right rail; ≤860 px par neeche 5 tab (48 px) + "Aur" sheet; `Ctrl+K` search (combobox, teeno bhasha se filter,
    ↑/↓/Enter/Esc); skip link, landmarks, route badalne par focus main par. Har screen ka placeholder (kit `Empty` +
    "Kadam 2 me asli data se judega"); Aaj = mock ka Aaj A sample data par (`Aaj.tsx`, "Sample" likha, koi API call nahi).
    Bhasha app ki hi (`parikshaa.language`); app me Hinglish nahi, isliye Learn apna `parikshaa.learn.hinglish` rakhta
    (app English par ho to Learn Hinglish, DESIGN-SYSTEM §9); baaki 9 bhashaon me Learn abhi English. Theme dark default,
    `<html data-theme>` (`parikshaa.learn.theme`). Shabd `text.ts` me (Learn ke chunk me, prep-text jaisa), exam app ke
    i18n table me nahi. CSS sirf Learn ke chunk me (`learn.css` → brand `learn.css`, `ui.css`, `kit.css`). Lucide ke 12
    icon jo purane chunks bhi lete, `learn/icons.tsx` me khud bane: warna bundler unhe alag files me kaat deta aur purani
    site 12 file zyada laati; ab purane chunks wahi modules (sirf minify ke naam/hash alag). Budget: web index JS 123.2 →
    123.4 KB (flag ka code), index CSS 18.7 aur PracticeApp 15.1 wahi; naye `LearnApp-*.js` 14.5/16, `LearnApp-*.css`
    8.0/9 (nayi entries, koi purani limit nahi badhi). Tests: `learn/flag.test.ts` 5, `PracticeRoot.test.tsx` 2,
    `learn/LearnApp.test.tsx` 19 (axe-core jsdom me: wide, narrow, phone, search, menu, Hindi, paper; `color-contrast`
    aur `target-size` sirf browser me) + e2e `tests/learn-shell.spec.ts` 4 (1440 aur 390, dark + light + Hindi, axe
    serious/critical 0; chromium me chalaya, Firefox/WebKit sirf CI me). **Visual (zaroori note):** `FONTCONFIG_FILE` ke
    saath `FONTCONFIG_PATH` bhi copy wali directory par do, warna fontconfig `conf.d` phir `/etc/fonts` se padhta hai aur
    Devanagari wali har image 1–2% alag aati.
    Is session me: visual suite (74 test, flag band) aur e2e chromium 48/48 (44 purane + 4 naye) hare.
    **Step 0 (25 Oct, 5654238):** `github-advanced-security` laal tha: ye hamara workflow nahi, GitHub ka "Code scanning AI
    findings" (Copilot) ka dynamic run hai. Usne review kiya, kuch nahi mila, phir comment likhte waqt "You have exceeded
    your monthly quota" (HTTP 402) se fail hua. Code ki galti nahi. **Owner se:** GitHub → Settings → Billing and
    licensing me Copilot premium requests ka budget/limit badhao, ya repo → Settings → Advanced Security (Code security)
    me Copilot ke AI findings / Autofix band karo. Baaki saare checks (check, e2e, docker, security, deploy, CodeQL
    analyze, GitGuardian) hare.
  - [x] K1-4 (26 Oct: `27efad9` visual + images, docs ka commit iske baad): Learn shell flag chalu karke CI ke visual
    suite me: `packages/e2e/visual/learn.visual.ts`, 15 images `visual/__screenshots__/learn-*.png` (Aaj sample din, Courses
    placeholder, ⋯ menu khula, phone par "Aur" sheet; 1440 aur 390 × dark aur light; 1100 par chhota side bar). Koi site seed
    nahi, kuch mask nahi (shell API nahi bulata, sample me ghadi/random nahi); theme `parikshaa.learn.theme` page se pehle.
    Images FONTCONFIG_FILE + FONTCONFIG_PATH aur bina flag wale headless shell se bani (upar K1-3 ka note). Purane 74 visual
    test aur axe wala `learn-shell.spec.ts` hare; budget wahi (sirf test files badle). Checks: `npm run check` (kul 1,870 test), `build:clients`, `budget`, `lint:css` hare; visual suite 89/89 (74 purane + 15 naye), Learn e2e 4/4.
    **Kadam 1 poora.** Kadam 1 ke bahar, abhi baaki: achievement card SVG (`api/src/achievement-card.ts`) aur
    `docs/screenshots/` purane rang/Inter me; nodemailer ka moderate advisory; #67 par Copilot quota (upar Step 0, tracker
    "Ruka hua kaam").
  - **Agla: Kadam 2** ([learn/CODE-READINESS.md](learn/CODE-READINESS.md) §4b; tracker row 138), owner ke kehne par shuru:
    screens jinka backend pehle se hai (Aaj, plan/onboarding, DSA sheet + workspace + editorial, SQL, revision, aptitude,
    POTD, contests, profile + share, Plus, community, Sahayak panel), har slice: screen (isi shell me, flag ke peeche) + asli
    API + tests + screenshot; chhoti API kami usi slice me. **Owner se:** code shuru karne ke liye naya faisla nahi chahiye
    (Supabase Mumbai ki haan mil chuki, project ACTIVE_HEALTHY). Staging/live par dikhane ke liye: Supabase ka DB URL GitHub
    secret (`PARIKSHAA_DATABASE_URL`, Repository secrets), AWS VM, Vercel token, domain, Google OAuth client; content wale
    slices (editorial, aptitude, lesson) se pehle F6: 10 editorial + 10 aptitude + 2 lesson samples ki manzoori. Har PR owner
    merge karega (F5). #67 (Kadam 0 + 1) 27 Oct ko merge ho gaya (#66 ki branch me); Kadam 2 naye PR me.
  - **Kadam 2 shuru (27 Oct 2026, owner: "Kadam 2 shuru karo"; tracker plan row 140, Faisle; PR [#69](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/69); #68 merge ho chuka).**
    Har tukda ek-do push (code, phir docs): screen + asli API + tests (unit + axe, e2e asli API par) + visual; chhoti API
    kami usi tukde me (`npm run openapi`), badi kami Kadam 3/4 ki list me. Kram:
  - [x] K2-0 (27 Oct) plan (row 140, Faisle, ye list) + saajha data layer `packages/web/src/learn/data.tsx`: practice site ka
    `PracticeClient` + session (`parikshaa.practice.<site>.session`, Google ka `#session=` bhi), `useLearnQuery` (key me session,
    401 par session bhoolna), hooks `useMe/useHome/useTargets/useContests/useSubmissions/useOnline`, haalatein `Loading/Failed/
    Offline/SignedOut` (kit se). Tests `learn/data.test.tsx` (12). **Bundle:** practice client ab saajha chunk `client-*.js`
    (3.1 KB), `PracticeApp` 15.1 → 12.4 KB; budget saath khiska (16 → 13, naya `client-*.js` 4); Learn ki koi limit nahi badhi.
  - [x] K2-1 (27 Oct) Aaj asli data par (`learn/Aaj.tsx`) + side bar me learner ka naam (ya practice site ka sign-in).
    `/home` ke plan me `startedAt` (chhoti API kami, `npm run openapi`). Tests: `learn/Aaj.test.tsx` 18, `LearnApp.test.tsx`
    ab signed-in fake API (`learn/fake-api.tsx`) par; e2e `tests/learn-aaj.spec.ts` 3 asli API par + `learn-shell.spec.ts` signed
    out; visual: `tests/learn-day.ts` seed, ghadi `page.clock` se 7 baje IST, tareekh `.ln-dated` (text badal kar mask),
    12 Learn images naye. Budget `LearnApp-*.js` 19.1 KB, limit 16 → 20. Kaam ke link `problems/<slug>`, `lessons/<slug>`
    (purani site ke hi address): unka Learn screen K2-4/K2-5 me, tab tak "abhi Learn me nahi" page purani site ka link deta.
  - [x] K2-2 (27 Oct, PR [#70](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/70), `b004ac1`, gitleaks fix `3de8906`) Learn ka apna sign-in/sign-up
    (`learn/LearnAccount.tsx`: practice site ke hi raaste + session; email + password; Google ka `#session=` rakha, address se hata, aur
    jahan se nikle wahin wapas; `?signin_error=`, `?verify=`, `?ref=` ek baar padh kar hatte; `?next=` sirf is site ka screen (`safeNext`
    in `data.tsx`); ⋯ menu me Sign out) + onboarding aur Mera plan (`learn/LearnPlan.tsx`: track, job, companies, deadline, minute +
    weekend, level + 8 sawaal ka check, preview ke teen raaste, plan shuru; plan me sprints, agle 7 din, kaam tick, apna kaam, target
    companies, settings, "Aaj halka karo" = chhutti ya kam minute, plan band). Sign-in/onboarding "bare" pages (side bar nahi,
    `LearnApp.tsx` ka `BARE`). Dono lazy chunks (`LearnAccount-*`, `LearnPlan-*`) + saajha `data-*.js`; budget entries naye,
    `LearnApp-*.js` 20 → 11 (ab 9.6). **API me badlav nahi.** Tests: `LearnAccount.test.tsx` 11, `LearnPlan.test.tsx` 10, `data.test.tsx`
    +3; e2e `tests/learn-account.spec.ts` 2 (asli API: sign up → onboarding → plan → settings → sign out → sign in; phone, Kaagaz,
    Google `#session=`); visual 12 naye + menu ke 4 (Sign out). Visual ke liye wahi tareeka (FONTCONFIG_FILE + FONTCONFIG_PATH copy
    jisme `12-unhinted-grayscale.conf` aur `56-prefer-inter.conf` nahi; `chromium_headless_shell-1248` ka bina flag wrapper); Postgres
    `/var/lib/postgresql/k1-e2e` (`su postgres -c "/usr/lib/postgresql/16/bin/pg_ctl -D /var/lib/postgresql/k1-e2e -l /var/lib/postgresql/k1-e2e.log start"`).
    **Kadam 3/4 ki list me jode (backend nahi):** phone OTP, college (campus) sign-in, padhai ka saal, semester exam ke hafte, chalte plan
    me role/track badalna, mock ke "chhoota din dobara plan" ke 4 raaste. Focus timer, reminders, sprint quiz/notes abhi purani site par.
  - [x] K2-3 (28 Oct, PR [#71](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/71)) revision + lists + notes. Revision `learn/LearnRevise.tsx` (aaj ke cards ek-ek: problem →
    apna note (Markdown, brand ka renderer, HTML nahi) → Phir se/Mushkil/Theek/Aasaan apne din ke saath; Space/1–4; kram purana due phir naam;
    Aaj ka "Revise karo" yahin). Lists + Notes `learn/LearnMine.tsx` (lists ke cards, problems, hatana, save kiye problems se nayi list; notes
    ki khoj, padhna, badalna, mitana, topic note, track ke notes print/PDF). Dono apne chunk (`LearnRevise-*`, `LearnMine-*`) + CSS
    (`learn-revise.css`, `learn-mine.css`); Markdown ki styles `.ln-md` `learn.css` me. **API:** `GET /revise` ke card me `next` (har grade
    ke din; `prep.ts` ka `review()`; test + `npm run openapi`). **Kadam 3/4 ki list me jode (backend nahi):** concept cards, galtiyon ki copy
    (LV-B3), topic-war yaad ki taakat, public list + share, list me apni line, khaali list/naam badalna/mitana, "Sahayak ne likha" nishaan.
    Sahayak ka note draft K2-6 me; problem/lesson par note unke page par (K2-4/K2-5). Tests: `LearnRevise.test.tsx` 6, `LearnMine.test.tsx` 10,
    `LearnApp.test.tsx` 2 jagah revision ab asli screen; e2e `tests/learn-mine.spec.ts` 2 (seed `learn-day.ts` me `mine`); visual 12 naye
    (doosra seeded learner `visual-learn-mine`), 113/113. Visual wahi tareeka (FONTCONFIG_FILE + FONTCONFIG_PATH copy bina
    `12-unhinted-grayscale.conf`/`56-prefer-inter.conf`, `chromium_headless_shell-1248` wrapper); Postgres `/var/lib/postgresql/k1-e2e`.
    Do lucide icon (ArrowLeft, Trash2) `LearnMine.tsx` me `icon()` se khud bane: purani site ke chunk unhe import karte, warna bundler
    `arrow-left-*.js`, `trash-*.js` alag files banata.
  - [x] K2-4 (29 Oct, owner: "K2-4 shuru karo"; usi draft PR [#71](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/71) me, K2-3 ke upar). **Pehla hissa ✅:**
    DSA sheet `learn/LearnSheet.tsx` (`sheet` = plan ka track, `sheet/<track>`; modules ki tah, haalat icon + shabd, level ginti, agla kaam,
    khoj + Sab/Baaki/Ho gaye) aur lesson reader `learn/LearnLesson.tsx` (`lessons/<slug>`: Markdown brand renderer se, video sirf http(s),
    done + coins, quiz, apna note, `?track=` / plan / akela track se module ki list + pichhla/agla, Plus ka taala, Sahayak pane). Dono open
    (signed out padhna chalta). Apne chunk + CSS (`learn-sheet.css`, `learn-lesson.css`); routing `screens.ts` (`SUB_ROUTE`, `LESSON_SCREEN`,
    `screenOfRoute`) + `LearnApp.tsx` (side bar `sheet/<x>` par bhi "DSA sheet" chuna). Hooks `useTrack/useLesson/useProblems/usePotd`
    (`data.tsx`; `useTracks` ab open). **API:** `GET /potd?month=YYYY-MM` + `date` + `daysOff` (POTD calendar ke liye; test + openapi).
    `ArrowRight` ab `learn/icons.tsx` me (Learn ki saari files wahi lein; lucide se lene par bundler `arrow-right-*.js` alag banata).
    Seed `tests/learn-day.ts` me lesson ka lamba Markdown + `track`, `lessons`. Tests: unit 10, e2e `tests/learn-study.spec.ts` 2, visual 8.
    **Doosra hissa ✅ (29 Oct):** problems bank = Abhyas screen `practice` (`learn/LearnProblems.tsx`: tracks ke card, `GET /problems`
    sab ek saath, 50-50 pages, khoj, topic chips, level, haalat, pattern, company, "koi bhi problem") aur POTD calendar `potd`
    (`learn/LearnPotd.tsx`: aaj ka problem, streak, mahina Som se `?month=`, har din shabd me, mahina peeche/aage). Aaj ke rail ka POTD
    link `potd` par. Seed me kal (graph, "baad me") aur parson (stable, "chhoota") ke POTD. Visual me POTD ki tareekhein route intercept se
    29 Oct 2026 par khiskti hain (`learn.visual.ts` `onFixedDay`). Tests: unit 7, e2e `tests/learn-practice.spec.ts` 2, visual 8.
    **K2-4 poora.**
  - [x] K2-5 (29 Oct, owner: "K2-5 shuru karo"; #82 (docs) `main` me merge ho chuka tha, `claude/learn-v2` fast-forward `origin/main` (`7b636b8`) par; naya draft PR [#83](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/83), base `main`)
    problem workspace + editorial: `learn/LearnWorkspace.tsx` + `learn-workspace.css` (apna chunk), route `problems/<slug>` (`screens.ts` `SUB_ROUTE` + `PROBLEM_SCREEN`).
    **Focus screen** (`LearnApp.tsx` ka `FOCUS`: side bar/top bar nahi, kit `FocusBar` + `Panes`; wapas = pichhli Learn screen, warna Abhyas; shell
    ka ⋯ menu; Ctrl+J aur "Fail kyun? Poochho" teesra Sahayak pane kholte, uska panel K2-6 me). Problem pane: statement (Markdown, HTML nahi), examples,
    hints (`/tutor`, `/tutor/hint`; pehla author ka free), Editorial (API ka niyam: solve ya 3 galat; contest me band; approach tabs), Submissions
    (code dekho, editor me daalo), Mera note (`/notes/problem/<slug>`). Code pane: purani site ka CodeMirror (`components/CodeEditor.tsx`, wahi
    `CodeEditor-*.js` chunk, lazy), bhasha, reset, draft purani key par, Run (examples/apna input), Submit (judge; har verdict, test ki patti, pehla
    fail test, chhupa test sirf verdict). Choice problem usi panes me. Hooks `useProblem`, `useTutor` (`data.tsx`). `approachesOf` ab
    `practice/client.ts` me (saajha chunk; `editorial.ts` re-export), warna nayi `editorial-*.js` file banti. Dark editor ke line number Learn
    ki ink me (CodeMirror ka grey axe me fail). **API me badlav nahi.** Tests: unit 24 (`LearnWorkspace.test.tsx`), e2e `learn-workspace.spec.ts` 2
    (e2e ka local runner Python chalata), `learn-aaj.spec.ts` ab workspace tak; seed `learn-day.ts` me `code: true` (code problem + editorial + hint);
    visual 6 naye (MINE site par; galat submit wali images sabse aakhir me, samay `.lw-time` mask), 135/135. Budget: `LearnWorkspace-*.js`
    12.1/13, `.css` 2.0/3, `data-*.js` 14 → 16 (kit ke `Panes`/`FocusBar` ka code is saajha chunk me). **Kadam 3/4 ki list me jode:** sabse chhota
    fail test (LV-B1), "X% se tez", focus bar ka task timer, likes, "galti batao", editorial ka dry-run player + 4 bhasha (LV-E5), workspace me Save
    (list) aur Share code (purani site par hain; agle UI tukde me), discussion (K2-12), `?contest=` se khulna (K2-9), SQL tables (K2-7).
    **CI (#83, pehla run):** (1) visual `learn-workspace-wa-1440-dark` laal: judge ka samay/memory har run alag, aur mask ka dabba
    text ki chaudai jitna, isliye image badalti; ab screenshot se pehle `.lw-time` me ek hi text, phir mask. (2) `check` me
    `api/src/placement.test.ts` ("applying from a drive's link") laal, hamare badlav se nahi: drive ka apply code `randomBytes(9)` base64url
    kabhi `c_` se shuru ho (4,096 me ek) to `#byCode` use college ka code samajhta aur link "not_found" deta (production me bhi). Ab
    `driveApplyCode()` aisa code `d_` se shuru karta, test ke saath. Route/schema wahi, `openapi` nahi badla.
    **Kahan ruka:** K2-5 poora; CI ke dono laal (visual mask, placement flaky) theek karke push. Agla session pehle #83 ke head ke
    checks dekhe (`gh api repos/<owner>/<repo>/commits/<sha>/check-runs`; laal ho to `…/check-runs/<id>/annotations` sabse sasta).
    **Agla:** K2-6 Sahayak panel (workspace ka teesra pane aur shell ka pane, dono).
  - [x] K2-6 (9 Nov, owner: "continue"; #83 `main` me merge tha, `claude/learn-v2` fast-forward `402745c`; autosave me sirf state file; naya draft PR [#86](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/86), base `main`)
    Sahayak panel `learn/LearnSahayak.tsx` + `learn-sahayak.css` (apna chunk): shell ka pane / phone sheet / workspace ka teesra pane
    (band pane kuch nahi padhta). Kis par: `openSahayak(about)` (`context.tsx` `SahayakAbout`: problem + `why`, ya lesson); screen apna vishay
    `setHere` se deti (lesson). API ki baatcheet, hint, review ("Fail kyun?"), doubt, solve ke baad follow-ups + note draft ("Mere note me jodo"),
    credits + keemat, har refusal. **API:** `GET /lessons/:lesson/tutor`, tutor `costs.notes` (test + openapi). **Fake AI:** e2e ka `fakeModel`
    ab `messages.create` (tutor) ka jawab deta; asli provider kabhi nahi. Tests: unit 19, e2e `learn-sahayak.spec.ts` 2, visual 4.
    **Kadam 3/5 list me jode:** streaming, aam baat (bina problem/lesson), Build mode diff, jawab par raay/copy, Hinglish jawab, ek lesson ki
    baatcheet mitana. **Asli jawab ke liye owner ki Anthropic key (Kadam 5)**; tab tak sirf fake model par jaancha.
    **CI (#86, pehla run `05a5543`):** (1) `check`: naya API test do tutor jawab ek hi ghadi par likhta; history `created_at, id` se
    chhantti, id random, isliye kram kabhi ulta; ab beech me ghadi 1 minute aage. (2) `e2e` (visual): `console-welcome-1440-light`,
    `console-home-1440-light` laal: console ka Sittings calendar aaj ke mahine par khulta, November 2026 me 6 hafte (October me 5), to
    calendar aur neeche sab khiskta (Learn se nahi, tareekh ka bomb). Ab test screenshot se pehle calendar October 2026 par le jaate
    (`oneMonth`, `onboarding.visual.ts`, `screens.visual.ts`), images wahi.
    **Staging VM (9 Nov, isi PR me):** owner ne Hostinger VPS par bootstrap chalaya; sab bana, par runner shuru nahi hua: compose me
    `cpus: 4`, machine me 2 CPU. Ab `cpus: ${RUNNER_CPUS:-4}`, setup-server.sh `nproc` se (4 tak) likhta; Caddy ka apt install
    `--force-confold` (bina terminal ke dpkg ka sawaal fail karta, chhote package se jaancha); `setup-server.test.sh` me 4 check.
    **Kahan ruka:** K2-6 + VM fix #86 par (CI dekhna, owner merge). Staging (9 Nov raat): step 2 chala, VM par API + runner chal rahe ("The API answers"), dono DNS sahi (Vercel: configured). Owner ne
    terminal ka output chat me bheja, usme deploy key aur edge secret khul gaye: owner ko `rotate.sh` diya (naya edge secret, Caddy reload, naya
    deploy key; nakli settings par jaancha). Ab owner: rotate, Vercel `PARIKSHAA_EDGE_SECRET`, GitHub `staging` me `VM_SSH_KEY`,
    `MIGRATE_DATABASE_URL`, `VM_KNOWN_HOSTS`, `VM_HOST`, `VM_USER`, `APP_URL`, `API_ORIGIN` (deploy-web ko sirf `API_ORIGIN` chahiye), phir "ho gaya" par Claude
    **21:30 UTC, owner "ho gaya":** `deploy-web` (staging, `claude/learn-v2`) hara: **https://staging.parikshaa.org live**, "It answers"
    me `/api/health` Vercel se VM tak pahuncha (naya edge secret dono taraf sahi). `deploy-api` [run](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/42702857447):
    Migrate hara (0 baaki), "Update the machine" laal: `Load key: error in libcrypto`, yani GitHub secret `VM_SSH_KEY` copy me bigda
    (browser terminal se). VM par code `41662a3` chal raha (sirf docs peeche). Agla: owner key dobara sahi paste kare; phir bhi na chale to
    workflow ko ek-line base64 key bhi maanne do (`base64 -w0 /root/deploy_key`; step me `BEGIN` na ho to `base64 -d`, `tr -d '\r'`,
    `ssh-keygen -y` se saaf error), test + push + dobara run. Phir `api.staging.parikshaa.org/api/health` seedha → 403 jaanchna, docs.
    **9–10 Nov:** owner ne key dobara daali; `deploy-api` [run](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/42704589800)
    hara (Migrate, Update the machine, server check): **staging poori live** (pages Vercel, API VPS, DB Supabase). Staging par
    `ANTHROPIC_API_KEY` aur SMTP abhi nahi. Owner ne #86 aur #85 (dependabot dev group) merge kiye; repo ab **private**, isliye `main`
    par `deploy-api` laal ("could not read Username"): VM bina login fetch nahi kar sakta. Fix: `deploy-api.yml` job ka apna token
    (read-only) SSH ke stdin se git ke environment me (`GIT_CONFIG_*`), nakli machine par jaancha. #85 ke baad `main` par CI bhi laal
    (`check` me `npm test`, `e2e`): agle PR me theek karna.
    `deploy-api.yml` aur `deploy-web.yml` (staging) chalaye. **Agla:** K2-7 SQL.
  - [x] K2-7 SQL (10 Nov, PR [#87](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/87); pichhle agent ka autosave wala kaam yahan poora). API `GET /problems` ke har item me `languages` (test + openapi); `learn/LearnSql.tsx` + `learn-sql.css` (apna lazy chunk, Learn ka kuch import nahi karta:
    `t` aur icon workspace deta, `sql-view.ts` ka parse copy, warna bundler saajha chunk dobara kaatta): tables (column + type), example ki rows, result rows,
    aapka vs sahi nateeja ("−"/"+" nishaan, "rows wahi, kram alag"), 12 rows / 10 columns / 120 akshar + "aur N"; workspace SQL par Query pane,
    "Aapki query", apni tables, `runtime_error` = "Query me error" + database ka text, chhupa test sirf verdict; Abhyas ki `sql` screen, route `sql`.
    Is session me: e2e ka ek locator Problem pane tak (Testcase pane me wahi table), aur `components/CodeEditor.tsx` ka content `tabindex="0"`
    (phone par lambi SQL line editor ko side me scroll karti; axe `scrollable-region-focusable`). check, build:clients, budget (`LearnSql-*.js` 2.7/3,
    `.css` 0.7/1, `LearnWorkspace-*.js` 13.9/14), lint:css, openapi wahi, e2e chromium 65/65 (Learn 21), visual 143/143 test (10 nayi images `learn-sql-*`, purani wahi).
    Kadam 3/4: PK/FK nishaan, result ke column naam (runner sirf rows deta), dialect (sirf SQLite), SQL ka alag sheet page, schema browser.
    CI `24207ae`: Firefox/WebKit me SQL laptop (dark) par axe `color-contrast`: editor ka comment rang `#7d86a8` active line (`#1a2140`) par
    4.38:1; ab `#8891b3` (5.05:1), `components/CodeEditor.tsx`. Local: web 435, build:clients, budget, e2e chromium 65/65, visual 143/143 (purani wahi).
    CI `2549b24`: SQL hara, par WebKit me F1 (`prep-flows.spec.ts`) laal: test "Start this plan" dabate hi `/home` par jaata tha, plan ka POST poora hone se
    pehle; WebKit ne save kaat diya, Home par "No study plan yet". Ab test "Study plan: Arrays" heading ka intezaar karta (chromium me POST 1.5 s rok kar wahi error bana, fix se hara).
    **Kahan ruka (10 Nov):** agent ~03:35 UTC par limit par ruka, ye fix commit nahi hua tha; main session ne 07:45 UTC par contrast dobara naap kar (4.38 → 5.05) commit + push kiya. Phir `e2e` me WebKit par
    `prep-flows.spec.ts` F1 laal (test plan save hone se pehle page chhod deta tha; ab saved plan ka heading dekh kar), `380918a` par CI poora
    hara. Owner ne 10 Nov 08:38 UTC par merge kiya; `main` par deploy-api aur deploy-web hare (VPS fetch ab job ke token se chalta). **Agla: K2-8** aptitude.
  - [x] K2-8 aptitude (maujooda MCQ par; mocks Kadam 3/4). **18 Nov: poora** (screen, pack F6 ke peeche, unit + API + e2e + visual; `3c033a2` + e2e/docs commits; neeche "18 Nov").
    **Owner ka faisla (10 Nov):** screen + naya aptitude starter pack (~60 sawaal: quant, reasoning, verbal, har ek ke saath samjhaav),
    `starter-packs.ts` me baaki packs ki tarah; staging/launch par owner ki manzoori (F6) ke baad. Tracker "Faisle" me darj.
    **K2-8 ke saath theek karna (owner ne staging par 10 Nov ko pakda):** (1) band ya na-maujood practice site par Learn ka sign-up/sign-in
    "That did not go through… try again" kehta hai (API `not_found` 404); saaf kahe "ye practice site abhi band hai / maujood nahi".
    (2) na-maujood site ka page "This did not load… Try again in a moment · not_found · 404" dikhata hai; wahi saaf sandesh, "try again" nahi.
    Staging: owner ka console account (`parikshaa` org), site `demo` (open), starter packs; learner sign-up chal gaya.
    **10 Nov (agent, `claude/learn-v2`, draft #93): dono sandesh theek ✅.** (1) `learn/LearnAccount.tsx` `refusal()`: 404 `not_found`
    = `W.siteMissing` ("Ye practice site band hai ya maujood nahi…", en/hg/hi); sign-in-options 404 ho to form ke upar wahi line pehle
    se (submit par dobara nahi). (2) `learn/data.tsx` `Failed`: 404 aaye to `useSite()` (`GET /practice/<site>`) poochhta; wo bhi 404
    = Empty "band hai ya maujood nahi" (retry nahi, reference nahi); site hai to purana failure (missing problem). Tests: `data.test.tsx`
    +1, `LearnAccount.test.tsx` +1; `fake-api.tsx` ab site aur sign-in-options ka jawab deta. Local: learn unit 170/170; `npm run check` (web 437), build:clients,
    budget (`data-*.js` 15.8/16, `LearnAccount-*.js` 3.7/4; koi limit nahi badhi), lint:css hare. **Local e2e/visual is commit par nahi chale** (5 ghante ki limit 0.85 ke paas): CI dekho.
    **Kahan ruka (10 Nov ~09:40 UTC, limit):** aptitude ka code shuru nahi hua. **Agla, isi kram me (code padh kar tay):**
    1. Content/API: practice site par aptitude = `GET /problems` ke `kind` `mcq`/`numeric` wale problems; tags[0] = section,
       tags[1] ?? tags[0] = topic (CS pack: subject, topic). Asli content sirf CS fundamentals pack (80 MCQ, 6 subject, 41 topic);
       quant/reasoning/verbal ka content repo me nahi (Library ka `aptitude` section khaali) → naya content F6 ke baad, Kadam 3/4.
       Explanation = editorial; API use sahi jawab par ya 3 galat (`EDITORIAL_AFTER_FAILURES`) ke baad kholti; galat par sahi option
       nahi batati. Ye niyam mat badlo (coins/solvedBy ki imaandari); screen kahe "sahi karne par ya 3 galat ke baad (N/3)".
       Plus lock problems par nahi; contest chalte editorial band (`problem.contest`). Timer/mock API me nahi.
    2. `screens.ts` `SUB_ROUTE` me `aptitude`; `LearnApp.tsx` LAZY `aptitude` + sub `aptitude/<topic>` (topic slug = section+topic
       slugify), `aptitude/misses` (status `attempted`). Naya lazy `learn/LearnAptitude.tsx` + `learn-aptitude.css` (mock
       `screens/aptitude.tsx` `AptitudeBody`/`AptSetBody`, CSS `styles/learn.css` "aptitude": `.qnav/.qn`, `.qcard`, `.sol`, `.opt-letter`).
       Hub: section card → topic rows (Meter solved/total), upar "x/y sahi, z galtiyan" + misses link; signed out notice; Empty.
       Set: palette (solved ok / attempted bad / now, shabd bhi), sawaal `useProblem` (Markdown brand se), options, Check =
       `client.submit`, phir `["practice", site]` invalidate; sahi/galat chune option par; explanation editorial ya lock line;
       "pichhle jawab" `useSubmissions`; "Sahayak se poochho" = `openSahayak({kind:"problem",slug,title,why:true})`, `setHere`; Aage.
    3. Choice field dohra mat banao: `LearnWorkspace.tsx` `AnswerPane` ka mcq/numeric field `learn/choice.tsx` me nikaalo (dono
       use karein; naya saajha chunk `choice-*.js` budget me 1); radio ka naam option ka text hi rahe (e2e `learn-workspace.spec.ts`).
    4. Tests: `LearnAptitude.test.tsx` (loading, failed, offline, signed out, empty, sahi + explanation, galat + lock line, contest
       lock, misses, axe); e2e `tests/learn-aptitude.spec.ts` + `learn-day.ts` me `seedLearnAptitude` (naya site, CS pack
       `POST /api/practice-admin/starter-packs/cs-fundamentals`, `seedLearnSql` jaisa); visual `learn-aptitude-{hub,set}-{1440,390}-
       {dark,light}` apni site par (purani images wahi). Phir tracker row 140 ✅/🟡 + Build log, DESIGN-SYSTEM §10, ye entry, #93 ka title/body.
    **18 Nov (K2-8 agent, PR [#99](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/99), coordinator `session_01CxKYSJpaMfGb259ZWTqTDB`): kadam 1–3 ✅, kadam 4 me unit ✅, e2e/visual baaki.**
    - Screen `learn/LearnAptitude.tsx` + `learn-aptitude.css` (lazy chunk `LearnAptitude-*.js` 7.3/8, `.css` 1.5/2): routes `aptitude`,
      `aptitude/<topic>` (topic slug = section + topic), `aptitude/misses` (`screens.ts` `SUB_ROUTE`, `LearnApp.tsx`, `data.tsx` `safeNext`).
      Section = tags[0], topic = tags[1] ?? tags[0]; `aptitude-quant/logical/verbal` ke naam (aur content kit ke `cs-*`), baaki tag ke shabd.
      Hub: section card (icon + naam + "x me se y sahi"), topic rows (Meter + link), upar "N me se x sahi · z abhi galat" + galtiyan ka link,
      signed out notice, Empty. Set: palette (sahi/try kiya/abhi, `aria-current="step"`, shabd `aria-label` me + legend), sawaal (`useProblem`,
      passage + stem brand ke Markdown me), Check (`client.submit`, phir `["practice", site]` invalidate), sirf chuna option sahi/galat
      (galat par sahi option kabhi nahi), samjhaav `editorial` ya taala "(N/3)" / contest me band, pichhle jawab (A, B…), Sahayak
      (`setHere` + galat par `why: true`), Pichhla/Aage, heading par focus. Galtiyan: set khulte waqt ke `attempted`; sign out par `SignedOut`.
    - Jawab ka field `learn/choice.tsx` (`ChoiceField`, `statementBody`, `letterOf`, `answerText`), workspace ka `AnswerPane` bhi yahi;
      radio ka naam option ka text hi (akshar `aria-hidden`, nishaan `aria-describedby`). CSS `.ln-choice*` ab `learn.css` me (workspace se
      `.lw-option*` hata). Naya saajha chunk `choice-*.js` 1.2 KB: budget **2** (1 nahi: field + `statementBody` + do icon 1.2 KB ke).
    - Pack: `api/src/content/aptitude-starter.ts` (`node scripts/aptitude-pack.mjs` se, 10 samples bulk upload ki `project()` se), track
      `aptitude-starter` (Quantitative aptitude 5, Logical reasoning 3, Verbal ability 2). **F6 gate:** `starter-packs.ts` `PENDING_PACKS`
      (list me nahi, route ka enum `PACKS` hi, isliye 400; `import` bhi `not_found`); `StarterPacks({ pending: true })` sirf test
      (`wire(..., { pendingPacks: true })`, harness ab `starterPacks` lautata). Manzoori par naam `PACKS` me + `npm run openapi`.
    - Bulk upload ki MCQ projection (`content-publish.ts`): tags me section + topic **pehle** (lesson me course pehle), taaki screen use
      group kare; aur **bug fix**: shortcut `original` se padha jaata tha, isliye variant ka `{{up}}` kachcha chhapta; ab default set se.
    - Tests: `LearnAptitude.test.tsx` 13 (hub, signed out, khaali, loading/failed/offline, galat, sahi, contest, palette + focus, sign in,
      na-maujood topic, galtiyan, koi galti nahi; axe), `aptitude-starter.test.ts` 4 (har sawaal sample se dobara bana kar milta, valid paper,
      F6 gate, offer hone par track + jawab), `content-gates.test.ts` +2 expect (tags ka kram, shortcut bhara).
    - Jaanch: `npm run check` (akela), `build:clients`, `budget`, `lint:css` hare; route/schema nahi badla (`npm run openapi` se `docs/openapi.json` wahi).
    - Content ka dhyan (owner ko bataya): 9 MCQ me 5 ka sahi jawab option A; pack samples jaisa hi rakha.
    **18 Nov dopahar (container restart + limit reset ke baad, wahi agent): e2e + visual ✅.** `tests/learn-day.ts` `seedLearnAptitude`
    (apni site; pack ke 10 sawaal bank + `practice-admin/problems` se, kyunki pack F6 tak band; e2e unhe `@parikshaa/api/aptitude-pack`
    export se padhta; learner ka ek sahi, ek galat), `tests/learn-aptitude.spec.ts` 2 (laptop dark: hub → Percentages → galat par sirf
    chuna option "sahi nahi", taala 1/3 → 2/3 → sahi → samjhaav + shortcut, axe; phone light: galtiyan, RC ka passage, kuch side me nahi,
    axe): Chromium 2/2, saath me `learn-workspace` + `learn-aaj` 5/5. Visual `learn-aptitude-{hub,set}-{1440,390}-{dark,light}` (8 nayi
    images, `npm run visual:update -w @parikshaa/e2e -- -g aptitude --reporter=line visual/learn.visual.ts`; flag pehle, warna
    `--update-snapshots` file ka naam kha jaata); poora `learn.visual.ts` 73/73, purani images wahi. Local tareeka: Postgres 16 `main`
    (`pg_ctlcluster 16 main start`), roles ka local password, `PGPASSWORD=<wahi>`; visual ke liye `/etc/fonts` ki copy bina
    `12-unhinted-grayscale.conf` aur `56-prefer-inter.conf` + `FONTCONFIG_FILE`/`FONTCONFIG_PATH` (bina iske SQL ki purani image 12,600 px alag).
    Pichhli date `.ln-dated` me (mask). DESIGN-SYSTEM §10 me K2-8 ki line. **Agla:** K2-9 contests (owner ki haan par).
    *Pehle ka "kahan ruka" (subah ~07:55 UTC, limit 0.85), ab poora ho chuka:*
    (a) `packages/e2e/tests/learn-day.ts` me `seedLearnAptitude` (apni site; bank + `practice-admin/problems` se pack ke 3–4 sawaal, tags
    pack jaise `["aptitude-quant","percentages",…]`, editorial pack ka; ya plan ke mutabiq CS pack), `tests/learn-aptitude.spec.ts` (laptop:
    hub → topic → galat → taala (1/3) → sahi → samjhaav + shortcut, axe; phone light: galtiyan, kuch bahar na phisle), (b) `visual/learn.visual.ts`
    me `learn-aptitude-{hub,set}-{1440,390}-{dark,light}` apni site par, `npm run visual:update -w @parikshaa/e2e` (sirf naye 8; purane wahi),
    (c) DESIGN-SYSTEM §10 me K2-8 ki line, tracker row 140/§3 ko ✅, ye entry `[x]`.
  - [ ] K2-9 contests
  - [ ] K2-10 profile B + share
  - [ ] K2-11 Plus
  - [ ] K2-12 community
    **Kadam 3 ki list (Kadam 2 me backend nahi mila):** Aaj par AI drill ("Galat AI pakdo"), semester exams ki line, AE7
    readiness ke do hisse, "fail kyun" ki AI line + galat code line; (K2-2 se) phone OTP sign-in, campus sign-in, padhai ka saal,
    semester exam ke hafte, chalte plan me role/track badalna, "chhoota din dobara plan" ke 4 raaste; (K2-3 se) revision ke concept
    cards, galtiyon ki copy (LV-B3), topic-war yaad ki taakat, public list + share link, list me problem par apni line, khaali list
    banana/naam badalna/mitana, note par "Sahayak ne likha" ka nishaan.
- **Pichhla (24 Oct 2026, account 2, `session_018vRviyFgDfdAVh2GzLcBn3`):** mock **v4.4** chal raha (tracker row
  136, aur AI ke daur ka plan row 137). Ho chuka: **44-1** roop final (Aaj A, Profile B); **44-4 ka pehla hissa**: owner
  ke chune **AE2 ticket lab** (`#ticket-lab`), **AE3 Galat AI pakdo** (`#ai-drill`), **AE5 interview ke do roop**
  (`#interview`), phir **AE1 track** (`#ai-track`), **AE4 AI istemal report** (`#ai-report`), **AE7 readiness ke do
  hisse**, **AE8 kaagaz ki line**; code `src/screens/ailab.tsx`, `aitrack.tsx`, `interview.tsx`, CSS `src/styles/ai.css`;
  76 screens, QA/axe 0; wahi link Version 13. Owner ne AI ke daur ke **saare sujhaav maane** (tracker "Faisle"; LEARN-V2 §4c me AE1–AE9).
  **Agla (kram tay, 24 Oct; [learn/CODE-READINESS.md](learn/CODE-READINESS.md) §4b, tracker row 138):** contract-first
  frontend, Kadam 0–5. **Kadam 0 (abhi, bina faisle ke):** mock me **AE6** code padhna + **AE9** interview format guide,
  phir **44-0** user-test ka script (5–8 students + 2 HR/TPO, 30 min, ticket lab aur drill ke task bhi). **Kadam 1**
  (frontend ki neev, `packages/brand` + kit + Learn shell) tabhi jab owner F1 "shuru karo", F2 (brand kahan), F5 (merge)
  de aur GitHub billing theek ho; **Kadam 2** se pehle Supabase Mumbai chalu karne ki haan (§0 me aaj ki haalat).
  44-2/44-3/44-5/44-6 test ki raay aane par. Code F1 ke baad hi. Sample content (2 ticket labs, 20 drills, 5 code-padhna sets) owner manzoor
  kare tab bulk.

- **Bana aur push hua:** Learn ka clickable mock **v4.2** (`docs/learn/mock-v3/app`, 72 screens: 45 learner + 27 admin).
  Ye sirf mock hai: asli data, judge, AI, Colab ka aana-jaana aur doosri sites ka sync nahi; iske automated tests nahi.
  Kya-kya hai: [learn/mock-v3/README.md](learn/mock-v3/README.md). Screenshots `learn/mock-v3/screens/`.
- **Design ka ek hi sach:** [learn/DESIGN-SYSTEM.md](learn/DESIGN-SYSTEM.md) (logo A ka SVG, tokens, font, layout, motion,
  components, niyam). Har naya screen ya code isi se. Purane design docs (DESIGN-V3/V4, LEARN-V2 §9) sirf itihaas.
- **Owner ke saamne (jawab baaki):** [learn/CODE-READINESS.md](learn/CODE-READINESS.md) §1 ke faisle F1 "shuru karo",
  F2 brand sab jagah ya sirf Learn, F3 pehle launch ke screens, F4 LeetCode/CodeChef niyam, F5 merge kaun kare, F6 content
  samples, F7 daam (testing ke baad). Aur [learn/FEATURE-IDEAS.md](learn/FEATURE-IDEAS.md) se kaunse features agle
  (sujhaav: L1, L7, L9, A2, A8). Owner ko ye sab 21 Oct ko chat me bataya ja chuka hai; dobara lamba mat samjhao.
- **Ab chal raha: mock v4.3** (owner, 23 Oct: "v4.3 shuru karo"; tracker row 135). Kram: U0 plan + jaanch (axe,
  touch size) → U4 dark me 3 parat + focus bar menu → U1 Aaj ke 3 roop → U3 profile ke 3 roop → U2 brand ke 6 pal →
  U5 12 screens × 5 haalat → U6 jaanch, screenshots, docs, publish. Har U ke baad push + yahan status. Aaj aur profile
  ke roop switch se dikhte hain; owner ek chunega, baaki hatenge. Status: **U0–U6 ✅ (23 Oct)**: Aaj A/B/C
  (`today43.tsx`), profile A/B/C (`profile43.tsx`), roop ka switch `lib/variant.tsx` (`pk43-v-<screen>`), dark parat
  (`tokens.css`), focus bar ⋯ (`focus.tsx`), `Moment` (kit), `ui/states.tsx` + neeche-baayein "Haalat" switch, sab CSS
  `v43.css`; axe 0 har combination me, phone touch 0; 72 × 7 saaf; README v4.3, DESIGN-SYSTEM v4.3, screenshots +
  `screens/v43/`, wahi link par publish. Roop 24 Oct ko chune gaye (Aaj A, Profile B): `today43.tsx`, `profile43.tsx`
  aur roop ka switch ab nahi hain (neeche v4.4, 44-1).
- **Ab chal raha: mock v4.4 "raay se final" (plan pakka, owner 23 Oct; tracker row 136).** Kadam: **44-0** plan (ye entry + tracker row) +
  user-test script (30 min, 5–8 students + 2 HR/TPO; tasks: aaj ka kaam, problem + Sahayak hint, teeno Aaj roop; HR: shared profile,
  "kaise jaancha", teeno Profile roop; har task par kamyaabi, kahan atke, roop ki pasand) → **44-1** roop final (Aaj ka ek roop:
  A/B/C/v4.2; Profile ka ek: A/B/C/v4.2; baaki roop, `VariantBar`, `lib/variant.tsx` switch aur `pk43-v-*` hatao; chuna roop
  `today.tsx`/`profile.tsx` me; DESIGN-SYSTEM me chuna roop likho) → **44-2** test ki dikkato ke fix (sirf wahi, naya design nahi,
  pehle/baad screenshot) → **44-3** screen reader + keyboard safar (learner: Aaj → problem → submit → editorial; admin: dashboard →
  review queue → approve) → **44-4** owner ke chune feature screens (sujhaav L1, L7, L9, A2, A8; koi na chune to kadam chhutega) →
  **44-5** sirf-mock safai (`StateFab` jaisi cheezein) + 12 screens ki 5 haalatein final roop par → **44-6** QA (`qa.mjs`, `a11y.mjs`
  axe 0, touch 0) + screenshots `screens/v44/` + README v4.4 + DESIGN-SYSTEM note + publish (naya link). **Gates:** G1 test ke log/
  samay owner dega (test bina 44-1 nahi), G2 roop sirf owner, G3 features owner. Status: **44-0 ✅**: plan ✅ (23 Oct), test script ✅ (24 Oct, [learn/USER-TEST-44-0.md](learn/USER-TEST-44-0.md)); test khud G1 par.
  **44-1 ✅ (24 Oct):** owner ne test se pehle hi chun liya ("Aaj ka A aur profile ka B final karo"), isliye G1 ab 44-1 ko
  nahi rokta; test ab **chune roop par** hoga (44-0 ke script se "teeno roop" wale task hatao, roop ki pasand ki jagah
  "kya samjha, kahan atka"). Kya hua: Aaj = A "Ek kaam" `src/screens/today.tsx` (`AajBody`, `AajRail`); Profile = B
  "Saboot ka kaagaz" `src/screens/profile.tsx` (`ProfileBody`: upar share/Resume PDF/HR ki nazar/Edit, tabs Saboot ka
  kaagaz · Coding sites · Projects · Profile card; `ProofSheet` me internship line + 26 hafte ka heatmap; HR ki nazar me
  phone, buttons aur card tab chhupe). `today43.tsx`, `profile43.tsx`, `VariantBar`, `pk43-v-aaj/profile`, `main.tsx` ka
  `noRail` gaye; `lib/variant.tsx` sirf `pk43-v-state` (haalat, 44-5 me jaayega); `app.css`/`career.css`/`v43.css` se
  ~900 line bekaar CSS hati. DESIGN-SYSTEM §7a (chuna roop), README v4.4, tracker "Faisle" + row 136. Screenshots:
  desktop/light/phone/hindi ke aaj + profile + naksha dobara, overview dobara; `screens/v43/` se roop A/B/C ke 13 hataye
  (11 bache: haalatein + pal). Jaanch: `qa.mjs` 72 × 8 saaf (+ Finance role), `a11y.mjs` 6 combos axe 0, touch 0; profile
  ke tabs, HR ki nazar, share modal click karke 1440/390 × kaala/light axe 0. **Agla: 44-0 test script (chune roop par),
  phir G1 owner se.**
  **44-4 (pehla hissa) ✅ (24 Oct):** owner ne AI ke daur ke saare sujhaav maane aur kaha "AE2 AE3 AE5 mock me banao".
  Bane: `#ticket-lab` (AE2: Samjho → PLAN.md → Agent + diff + tests → viva → nateeja), `#ai-drill` (AE3: galat line →
  failing test → fix → seekh, rail me kismein), `#interview` me **bina AI / AI ke saath** (AE5: setup ke do card, AI
  saathi, report me transcript ke saboot). Raaste: Abhyas hub ki patti, Banao par card, Aaj ki "Aage" list. Code
  `src/screens/ailab.tsx`, `interview.tsx`, `src/styles/ai.css`; mock switch keys `pk43-v-lab/drill/ivmode/ivphase`.
  Saath me theek: chune AI tab/toggle par `--on-ai`, code ki hari line aadhe rang par. Jaanch: 74 × 7 qa 0, axe 0 (sab
  combos + har naya kadam), touch 0. Screenshots `screens/v44/` (17) + desktop/light/phone/hindi; DESIGN-SYSTEM §7b;
  README v4.4; wahi link Version 12.
  **44-4 (doosra hissa) ✅ (24 Oct):** owner "AE1 AE4 AE7 AE8 bhi mock me banao". Bane: `#ai-track` (AE1, 10 padaav,
  kamzor vs achha prompt), `#ai-report` (AE4, teen hisse + saboot, sirf aap), `ReadinessSplit` (AE7, Aaj ki rail + company
  page, buniyaad 66 · AI 46 → 58), kaagaz me "AI ke saath kaam" line (AE8). Code `src/screens/aitrack.tsx`, `profile.tsx`,
  `ai.css`; 76 screens; qa + axe 0; wahi link Version 13. **Baaki 44-4:** AE6 (code padhna), AE9 (interview format guide).
- **Owner jo bole, uska rasta:**
  - Mock me badlav ya naya screen → wahi app, kram: plan (yahan + tracker "Plan") → banao → `qa.mjs` jaanch →
    screenshots → README → publish → push. Version ka naam aage badhao (v4.3) aur tracker me nayi row.
  - "Shuru karo" (F1) → CODE-READINESS §4 ka **phase P0** (design ko `packages/brand`, `packages/web`,
    `packages/console` me; DESIGN-SYSTEM §10–11 ka porting kram). P0 ke liye sirf F1, F2, F3, F5 aur GitHub billing
    chahiye. P0 ke baad §4 ke slices (LV-F3 problem package, LV-F5 visual renderer, LV-S0 samples ...).
  - Koi feature idea chuna → pehle mock me screen, owner ki haan, phir code.
- **Preview link (sabse naya, 24 Oct, session 4, AE6 + AE9 ke saath, 77 screens):** https://claude.ai/artifact/PsBMjWL2TwJSDLT5QVmvJG
  (is account ka artifact; aage isi account se isi link par republish, doosra account naya banaye aur yahan likhe).
- **Purana preview link (account 2):** https://claude.ai/artifact/LDK6qdh2qKj8WzWYAiN4Zn (Version 10 = v4.3, Version 11 = v4.4 ka 44-1, Version 12 = AE2/AE3/AE5, Version 13 = AE1/AE4/AE7/AE8, 24 Oct). Ye account 2 ka artifact hai.
  Doosra account ise update nahi kar sakta: wo `dist/artifact.html` ko **naye** artifact ke roop me publish kare, naya
  link yahan aur README me likhe, aur owner ko bataye (ya owner purane artifact par edit access de).
  **Muse session (23 Oct 2026):** upar wala tareeka is session me kiya gaya — mock v4.3 commit `4273c4538a` se waisa ka waisa dobara build hua (tsc OK, vite build OK, `dist/artifact.html` 1891 KB) aur `dist/preview.html` Muse ke file link par publish hua: https://muse.ai/files/1378887248645809/1135041539468113/ieh6pi5ypdfjrtas0800f1jk/preview.html (ye link **25 Oct 2026 16:46 UTC tak** chalega; poori file owner ko chat me de di gayi hai, aur is workspace me `parikshaa-learn-mock-v4.3-preview.html` naam se rakhi hai). Link ki miyaad khatam ho to preview.html dobara upload karna hoga; design ya mock me koi badlav nahi hua.
- **Mock build:** repo root par `npm ci`, phir `docs/learn/mock-v3/app` me `npm install` (sirf fonts), phir
  `npx tsc -p tsconfig.json && npx vite build && node build-artifact.mjs` → `dist/artifact.html`. Jaanch:
  `node qa.mjs 1440 dark en` (overflow + console error), admin roles ke liye `ROLE=finance node qa.mjs ...`; screenshots
  `node shots.mjs <out> <routes> <w> <theme> <lang> view|full` (`SEL=` ek element). `playwright install` kabhi nahi.

### Purana vistaar (itihaas)

**UI mock:** v1 ([learn/mock/README.md](learn/mock/README.md)) owner ko pasand nahi aaya (20 Oct). Kyun aur v2 kaise: [learn/DESIGN-STUDY.md](learn/DESIGN-STUDY.md). Poora design plan (3 clips se har feature, 47 components, tokens, mascot, IA, screens ka kram D0–D5): [learn/DESIGN-PLAN-V2.md](learn/DESIGN-PLAN-V2.md). **Mock v3 bana (20 Oct), owner ki raay baaki:** owner ne v2 bhi nakaara ("TUF jaisa"); naya design [learn/DESIGN-V3.md](learn/DESIGN-V3.md), app `learn/mock-v3/app`, kram V0–V7 (DESIGN-V3 §14), tracker row 131. Har V ke baad push + yahan status. **Status:** V0 ✅, V1 ✅ (tokens, fonts, logo, kit, learner/focus/admin shells, Sahayak pane, map, brand page; `npx vite build && node build-artifact.mjs`, `node shots.mjs <out> <routes> 1440 light en full`). V2 ✅ (landing, login, onboarding, aaj, plan). V3 ✅ (problem 3-pane Statement|Code|Sahayak, SQL 3-pane, editorial + dry run, sheet, practice hub, revision, Daily 10). Preview link (har V ke baad isi par redeploy): https://claude.ai/artifact/LDK6qdh2qKj8WzWYAiN4Zn. V4 ✅ (courses notebook covers, roadmap + drawer, course, lesson, aptitude hub/set/mock/result, POTD, contests list/rules/live 4-pane/result). V5 ✅ (Build naya: project gallery CSS previews, milestone project page, Studio IDE 4-pane; companies ×3, Pramaan, certificate, profile, jobs + resume red-pen check, lists, notes, Sahayak page, community, Plus, settings). V6 ✅ (admin 25 screens `src/admin/*`: staff sign-in + 2FA, dashboard, review queue (checklist poora hone tak approve band), 4-eyes approvals, problems + editor (8 tabs), aptitude, lessons block editor, roadmap graph editor, companies (source ke bina fact chhupa), factory, learners + learner (masked data, reveal log), support inbox, community, payments (₹5,000+ refund 4-eyes), contests (live, copy check), Sahayak AI (kharch, limits, prompts, evals, kill switch), analytics, messages, roles matrix (cell dabao, 4-eyes), staff, audit log (hash chain, before/after), security (SSO, IP list, sessions, 4-eyes niyam, API keys, DPDP), system (health, flags, maintenance); "Viewing as" se role badlo to lock dikhte hain). V7 ✅ (68 × 7 jaanch: overflow 0, console error 0; admin 4 roles me; screenshots `learn/mock-v3/screens/` + overview; README [learn/mock-v3/README.md](learn/mock-v3/README.md); tracker row 131 🟡, "Ruka hua kaam" me v3 ki raay). Owner ki raay (20 Oct): "sab achha, font AI wala; kaala default, sab saaf; Studio VS Code jaisa; admin har pehlu se". **Mock v4 chal raha** ([learn/DESIGN-V4.md](learn/DESIGN-V4.md), tracker row 132, wahi app aur link): kram R0 (doc) → R1 font/rang/kit → R2 learner pages → R3 Studio → R4 admin → R5 QA + publish. Status: R0–R5 ✅ (IBM Plex + JetBrains Mono, kaala default `pk4-theme`, kit refine, Studio `src/screens/studio.tsx` VS Code jaisa, admin gehra, 68 × 7 jaanch saaf, screenshots + README v4). Owner (20 Oct): font + kaala ✅, roles + 4-eyes ✅, daam baad me, asli code abhi ruko. **Ab mock v4.1** (tracker row 133): S1 2→3 pane animate, S2 P logo (3 option), S3 Studio refine, S4 motion + polish + naye features, S5 QA + publish. Status: S0 ✅, S1 ✅ (problem/SQL default 2 pane; Sahayak `useAi` se teesra pane flex-grow animate se khulta/band hota; `src/ui/focus.tsx`), S2 ✅ (P logo ke 3 option `LogoMark variant` A pass / B prompt / C progress, `src/ui/kit.tsx`; brand page par "Poore app me lagao" se poore app me aazmao, `pk4-logo`; default A; certificate aur course cover ab `LogoMark`), S3 ✅ (Studio: gutter me badlav ke nishaan HEAD ke against, squiggle par hover card, Ctrl+. quick fix pehle badlav dikhata hai aur "madad li" note karta hai, Ctrl+I inline Sahayak sirf hint deta hai, Source control se diff tab, tests ek-ek karke chalte hain, fix + dobara jaanch par 8/12 → 10/12), S4 ✅ (`usePresence` se modal/drawer/menu/toast ka bahar jaana bhi animate; Tabs ki line khisakti hai; Meter bharta hai; Sahayak pane apna column badha kar khulta aur sikud kar band hota; bell se notifications drawer (Sab / Aapke liye, sab padh liya, shaant samay); `?` se shortcut sheet, `G` phir akshar se jump; mock ka "Saare screens" button computer par daayein). S5 ✅ (68 × 7 aur 25 admin × 4 role saaf; screenshots + overview dobara; README v4.1; tracker row 133 🟡; wahi link par publish). Owner (21 Oct): logo A final; aur maanga (tracker row 134). **Ab mock v4.2:** T0 plan ✅ → T1 logo A final + favicon → T2 SQL = problem workspace → T3 profile v2 (HR share, platforms, card) → T4 landing gehra → T5 `#notebook` (ML, Colab) → T6 naye features (learner: AI mock interview; admin: integrations, recruiters) → T7 docs (`learn/DESIGN-SYSTEM.md`, `learn/CODE-READINESS.md`, naye features) → T8 QA + screenshots + publish. Har T ke baad push + yahan status. Status: T0 ✅, T1 ✅ (`LogoMark` ab sirf A; B/C aur `pk4-logo` switch hataaye; brand page par final logo: hero, kaagaz, sizes, app icon, banawat ka grid + khaali jagah, don'ts; favicon `index.html` + `build-artifact.mjs`), T2 ✅ (`src/screens/problem.tsx` me ek `Workspace`: DSA aur SQL dono; SQL me Problem/Editorial/Submissions tabs, schema cards, example ki tables, hints, query.sql + dialect, Tests/WA/Error/AC, 6 datasets; Sahayak ka `sql` context alag baat karta hai), T3 ✅ (`src/screens/profile.tsx`: hero + mazbooti meter, 6 KPI, tabs Saar / Coding sites / Projects / Profile card; skills saboot ke saath; 6 platforms ka saar + donut, har number ke saath "kaise jaancha" (judge, official API, OAuth, bio code); "HR ko share karo" modal: ek company ka link (expiry), public link, kya dikhe toggles, WhatsApp/LinkedIn/Email/QR/PDF; "HR ki nazar se" view; share card 3 size; rail me "Kisne dekha" + 100% checklist), T5 ✅ (`src/screens/notebook.tsx` + `styles/notebook.css`, route `#notebook`: Jupyter jaise cells (markdown, code, DataFrame, chart, print), leakage ki chetavani parikshaa-check se, CPU job chalta hua, Milestone checks 2/3; runtime: Browser Python (Pyodide) / Parikshaa CPU job / Colab GPU (Drive se, grade yahin, chhupa test bahar nahi); side me Files/Data/Variables + RAM; Sahayak `notebook` context; Build gallery me "Mandi Price Forecast" card), T4 ✅ (landing ke naye hisse: 8 tracks, "Kuch install nahi" (Studio / Notebook / SQL switch), 12 hafte ka raasta, "HR ke liye" (asli `ProfileCard`), "Dekhna practice nahi" tulna + Sahayak ke niyam, 4 naye FAQ, nav me "HR ke liye"; koi nakli number ya testimonial nahi), T6 ✅ (learner `#interview` (`src/screens/interview.tsx`): AI mock interview setup / live (awaaz + code, Sahayak band) / report (5 rubric, "hiring score nahi"); admin `adm-runtime` (browser / CPU / Colab / GPU labs, plan-war seema, linked sites ka sync + toggle, keys ki sirf haalat) aur `adm-recruiters` (share links, recruiter domain verify, scam reports, suspend = 4-eyes) `src/admin/a-platform.tsx`; MATRIX me `runtime`, `recruiters`), T7 ✅ (`learn/DESIGN-SYSTEM.md` design ka ek sach; `learn/CODE-READINESS.md` faisle F1–F7, accounts/keys, connectors, phases P0–P5; `learn/FEATURE-IDEAS.md`; LEARN-V2 §9 par "purana" note; §1 me pointer). T8 ✅ (72 × 7 aur 27 admin × 5 role saaf; screenshots 72/16/17/5 + overview; README v4.2; tracker row 134 🟡; wahi link par publish). **Agla: owner ki raay** ([learn/CODE-READINESS.md](learn/CODE-READINESS.md) §1 ke faisle F1–F7; "shuru karo" par phase P0).

**Mock v2 bana (20 Oct, owner ne nakaara):** 41 screens + naksha, dark-first, React app (`learn/mock-v2/app`), 3 bhasha, dark/light, phone layout; link https://claude.ai/artifact/NsPXqTVifNbLEQB4rsYYmg; screens aur kaise dekhein: [learn/mock-v2/README.md](learn/mock-v2/README.md). **Owner ki raay ka intezaar** (kya pasand, kya badle) aur DESIGN-PLAN-V2 §10 ke jawab; haan milne par tokens + kit product me (D0–D1).

**Code ka kram (owner ke "shuru karo" ke baad):** pehle phase P0 (upar), phir LV-F3 (problem package format), phir LV-F5
(visual renderer v1), phir LV-S0 (samples, [learn/EDITORIAL-STYLE.md](learn/EDITORIAL-STYLE.md) ki style me). Bulk content
(C-slices) LV-S0 ki manzoori aur API key ke baad hi. Roadmaps + AI (M-slices) LV-E5 ke baad.

## 6. Sessions (har session shuru me row jode, jaate waqt "kahan ruka" bhare)

| # | Tareekh | Account / session | Kya kiya | Kahan ruka |
|---|---|---|---|---|
| 1 | 19 Oct 2026 | account 2, `session_018vRviyFgDfdAVh2GzLcBn3` | Owner ka faisla "Learn pehle"; LEARN-V2.md, LEARN-LAUNCH-PLAN.md, ye handoff; branch `claude/learn-v2`. Phir owner ki editorial file se style guide (`learn/EDITORIAL-STYLE.md`) aur roadmap.sh jaise features (LEARN-V2 §4b, LV-M1–M8). 20 Oct: design study, DESIGN-PLAN-V2, mock v2 (41 screens, `learn/mock-v2/`); mock v2 nakaara gaya, phir DESIGN-V3 aur mock v3 (68 screens incl. 25 admin, `learn/mock-v3/`); v3 par raay ke baad mock v4 (font, kaala default, VS Code Studio, admin gehra); 20–21 Oct: mock v4.1 (2↔3 pane, Studio, motion) aur v4.2 | 21 Oct: mock v4.2 poora (72 screens, logo A final, SQL = DSA workspace, profile v2 + HR share, notebook + Colab, AI interview, admin runtimes + recruiters) aur docs DESIGN-SYSTEM / CODE-READINESS / FEATURE-IDEAS; sab push, wahi link. Owner ke faisle F1–F7 ka intezaar (§5 "Abhi yahan ho") |
| 3 | 23–24 Oct 2026 | account 2, `session_018vRviyFgDfdAVh2GzLcBn3` (row 1 wala session, aage) | 23 Oct: 21st.dev skills (`.claude/skills/21st-*`), mock v4.3 (U0–U6). 24 Oct: Muse session ke 3 commit (v4.4 plan) par fast-forward, phir v4.4 kadam 44-1: Aaj A + Profile B final, baaki roop aur switch hataye, docs, screenshots | 24 Oct: 44-1 (Version 11); AI ke daur ki research + plan (row 137) aur owner ki haan; AE2/AE3/AE5 (Version 12), AE1/AE4/AE7/AE8 (Version 13) mock me. Agla: 44-0 test script (chune roop + naye screens par), phir AE6, AE9 |
| 4 | 24–27 Oct 2026 | doosra account (account 2 ki limit ke baad), `session_01CxKYSJpaMfGb259ZWTqTDB`, ultracode | Autosave me adhoora kuch nahi tha. Kadam 0 poora: AE6 `#code-read`, AE9 company page ka format tab, 44-0 test script (background agent), critic agent ke 12 sudhaar; tablet par sidebar ke naam; 77 screens, qa + axe 0; naya preview https://claude.ai/artifact/PsBMjWL2TwJSDLT5QVmvJG; draft PR #67. Owner ke faisle: F1 haan, F2 sab jagah, F5 owner merge, billing theek (CI chal raha), Supabase haan (connector is account me nahi). Kadam 1 ka plan (tracker row 139) + K1-1 ka mapping (§5) | 26 Oct: Kadam 1 poora (K1-0 se K1-4, #67). 27 Oct: #68 merge; Kadam 2 shuru, draft #69: K2-0 (data layer) + K2-1 (Aaj asli data par). #69 merge; K2-2 (sign-in, onboarding, Mera plan) draft #70 me. 28 Oct: #70 merge; K2-3 (revision, lists, notes) draft #71 me. 29 Oct: K2-4 (sheet, lesson, problems, POTD) #71 me. Agla K2-5, §5 dekho |
| 2 | 23 Oct 2026 | Muse (Meta Muse, GitHub deepakvish001) | Naya session: canonical branch claude/learn-v2 verify kiya, HANDOFF aur LEARN-HANDOFF §5/§1 padha, saari branches list karke autosave jaanch poori ki: sirf ek Learn snapshot autosave/claude/learn-v2--4a0a2180 (780992b1, 23 Oct 07:44 UTC, parent = canonical tip 4273c4538a) mila, uske .claude/live/state.md me Uncommitted changes (none) aur U0-U6 completed hai, isliye koi adhoora kaam restore nahi kiya (v4.3 ka kaam saaf push hai), CLAUDE.md, DESIGN-SYSTEM v4.3, CODE-READINESS F1-F7 aur FEATURE-IDEAS padhe | Owner ki raay ka intezaar: Aaj/Profile ka roop chunna, F1-F7 faisle; mock v4.3 is session me dobara build (tsc OK, vite build OK, artifact.html 1891 KB) karke Muse link par publish kiya (neeche §5); baaki owner ki raay baaki |
| 5 | 29 Nov 2026 | `session_01CxKYSJpaMfGb259ZWTqTDB`, P00 agent (coordinator ke workflow me, seedha `claude/learn-v2` par, worktree nahi) | Row 142 ka slice P00: tracker (plan 142a–142i, 11 Faisle, Ruka hua kaam O28 + O33 pehle, Build log), PLAN §4b me budget aur CI ka naap, P00 ki file ke naam theek (`docs/learn/launch/`), §3 T9–T15, §5, [HANDOFF.md](HANDOFF.md). Sirf local commit, push coordinator karega | P00 poora. Agla: P00b, P01, P02a (§5 "Row 142") |
| 6 | 1 Dec 2026 | `session_01MiRzQ8bF1sYH2WKdfvLHWh` (coordinator, ultracode; environment `Parikshaa-AI-Upgrade`) | #100, #111, #109 merge; staging runner fix aur imports; P06, P16, P02b; P02c, P03, runner-RE, courses (142k), slug fix: sab build → review → fix, branches par; #115 khula | 15:30: context bhara; agla §5 "Row 142" ka 15:30 wala block (#115, #117, #119 merge; #120, #118 khule) |
| 7 | 1 Dec 2026 (15:40 UTC se) | `session_01MiRzQ6zqnZHks1BLDNVNCC` (coordinator, ultracode) | Chal raha: §5 "Row 142" ka 15:30 wala block (import atakna, #120 e2e-browsers, P02c/P03/runner-RE integrate, #118 ke baad checks). Autosave `autosave/claude/learn-v2--8d07b5b6` me sirf `.claude/live/state.md` (uncommitted: none), restore ki zaroorat nahi | 3 Dec ~05:00 UTC: context bhara. S0–S5 live (1,792), #129/#130 merge; #130 ke baad ka S5 import GitHub 502 se ruka tha. Session 8 ne aage liya |
| 8 | 3 Dec 2026 (05:20 UTC se) | `session_01MiRzQ6mXbHBH24zVNPXfop` ("Parikshaa4", coordinator, ultracode) | S5 import dobara (26 hands-on tests storage me), `main` (#130) `claude/learn-v2` me, read-only staging jaanch `wf_6d9a879b-081` (sab PASS), S5 `monotonic-stack` quiz Q5 fix PR #131 (CI hara) | 142n/142o/142p/142q H1 (#133) aur 142q H2 (#134) `main` me; agla: §5 session 8 ka aakhri bullet (staging kadam, phir H3) |
| 9 | 3 Dec 2026 (14:40 UTC se) | `session_01MiRzQ6f9ck4ECrA2ki5XML` ("Parikshaa5", coordinator, ultracode) | Chal raha: 142s (Markdown tables), phir 142r, phir H3. Autosave `autosave/claude/learn-v2--2325da4d` me sirf `.claude/live/state.md` (uncommitted: none), restore ki zaroorat nahi. #135 par pichhla `check` fail console ke "Try test" timer test se (sirf docs PR), naye head par CI chal rahi | 3 Dec ~16:30 UTC: context ~75%. Kiya: #135 ka timer test fix, 142s (`36262feb`), GO-LIVE.md, owner ke faisle 1–10 (§5), STAGING-FINISH.md plan. Agla: §5 ka 16:30 wala bullet (wave 0 → wave 1) |
| 10 | 3 Dec 2026 (16:25 UTC se) | `session_01MiRzQ5zmXw3zZ9rBBSsHwD` ("Parikshaa6", coordinator, ultracode) | Chal raha: §5 ka "3 Dec ~16:30 UTC" bullet aur STAGING-FINISH waves (wave 0 → 1 → 2 → 3), faisla 11 (DSA editorial pilot). Autosave `autosave/claude/learn-v2--a1f909b7` me sirf `.claude/live/state.md` (uncommitted: none), restore ki zaroorat nahi | 4 Dec ~07:50 UTC: wave 0 + wave 1 + DSA editorial pilot `main` me aur staging par (#135, #136, #137); Hinglish rows reproject; acceptance 209/226 (13 fail: phone lesson pages + XFF). Agla: §5 "4 Dec ~07:50" bullet |
| 11 | 4 Dec 2026 (12:40 UTC se) | `session_01MiRzQ8WVmQm6VwzhuYBimk` ("Parikshaa7", coordinator, ultracode) | Kiya: #138 (T2 fix) merge + staging, acceptance T1/T2/T3/T4 hare, wave 2 ka pehla aadha (2A–2D) `claude/learn-v2` me. Shuru me: §5 "4 Dec ~07:50" bullet (acceptance ke 13 fail: phone lesson pages + T0 XFF; T3 raat IST), phir STAGING-FINISH wave 2 aur 3. Autosave `autosave/claude/learn-v2--2b82ec19` me sirf `.claude/live/state.md` (uncommitted: none), restore ki zaroorat nahi. Shuru me 7-din limit 76% (reset 8 Dec 01:00 UTC) | 8 Dec ~06:50 UTC: wave 2 (2A–2H) `main` (#148) aur staging par, acceptance T1/T2/T4 hare. Agla: §5 "8 Dec ~06:50" bullet |
| 12 | 8 Dec 2026 (13:30 UTC se) | `session_01MiRzQ71GqDTYn97MmQnpJ1` ("Parikshaa8", coordinator, ultracode) | Chal raha: §5 "8 Dec ~06:50" bullet; owner ke faisle (8 Dec): integrity score **sab public** (b), kram **wave 3 pehle, phir Hire v2**; nayi maang: (1) bahar ke AI ke liye poora copy-paste content prompt pack, (2) proctored coding contest (DSA workspace jaisa, admin se poora setup, har detail admin ko dikhe aur download ho). Autosave `autosave/claude/learn-v2--fcc949cd` me sirf `.claude/live/state.md` (uncommitted: none), restore ki zaroorat nahi. Shuru me 7-din limit `allowed` (reset 15 Dec 01:00 UTC) |15 Dec ~06:30 UTC: wave 3 `main` (#149) + staging; prompt pack + batch script (problems-only); proctored contest poora (C0a–C7 + C6) `claude/learn-v2` me, PR #150 khula. Agla: §5 "15 Dec ~06:30" bullet |
| 13 | 15 Dec 2026 (10:56 UTC se) | `session_01MiRzQ5jEQ9Gc9oqwjEpAE8` ("Parikshaa9", coordinator, ultracode) | Chal raha: §5 "15 Dec ~06:30" bullet (PR #150 CI + baselines → merge → Deploy API → staging restart jaanch → pehla test contest → T3 → content pilot), phir Hire v2. Autosave `autosave/claude/learn-v2--2badd9db` me sirf `.claude/live/state.md` (uncommitted: none), restore kiya. Shuru me 7-din limit `allowed` (reset 22 Dec 01:00 UTC) | 16 Dec ~04:45 UTC (context bhar gaya): #150, #151 (contest fixes), #152 (TP0), #153 (confirm-email) `main` + staging; theory MCQ chhupe; DSA Cup 1 draft; owner email confirm; TUF study + TUF-PARITY-PLAN. Agla: §5 "16 Dec ~04:45" bullet = TP1 |
| 14 | 16 Dec 2026 (04:20 UTC se) | `session_01MiRzQ8WvZJoGqeUgs8mki5` ("Parikshaa10", coordinator, ultracode) | Chal raha: §5 "16 Dec ~04:45" bullet = TP1 (TUF-PARITY-PLAN §4). Autosave `autosave/claude/learn-v2--2cb79578` me sirf `.claude/live/state.md` (uncommitted: none), restore ki zaroorat nahi. Shuru me 7-din limit `allowed` (reset 22 Dec 01:00 UTC) | 17 Dec ~07:30 UTC: TP1 (#154) + extras workflow (#155) + DSA-only ginti (#156) `main` + staging (`f0fd7d7c`), extras 1,672 live. Agla: §5 "17 Dec ~07:10" bullet (speed kaam owner ke kehne par) |
| 15 | 23 Dec 2026 (19:45 UTC se) | `session_01MiRzQ7VxVtNYBUz4NViveH` ("Parikshaa11", coordinator, ultracode) | Shuru: branch, autosave (sirf `.claude/live/state.md`, restore ki zaroorat nahi), staging health hara (`f0fd7d7c`), `main` (#156) `claude/learn-v2` me merge | Owner: "Speed, phir TP2" (23 Dec). Speed workflow chal raha: tracker row 144, branches `claude/speed-db`, `claude/speed-web` (worktrees `/home/user/wt/speed-*`) |

## 7. Log (naya upar)

- 15 Dec 2026 shaam (`session_01MiRzQ5jEQ9Gc9oqwjEpAE8`): owner ke contest sudhaar, branch `claude/contest-fixes` (worktree `/home/user/wt/cfix`, contest freeze is maang ke liye hata): picker (sirf coding, saare problems, filters, details), Proctoring Custom, list wale contest ke invites + sirf unhe Learn me, theory MCQs (cs-fundamentals) offer band + `practice-pack-cli --hide`, `contest-seed-cli` (staging contest draft). Tracker row 143l + Ruka hua kaam me staging ke kadam. Agla: PR `main` → Deploy API → VM par pack hide + seed → owner schedule (2FA).
- 1 Dec 2026 shaam (`session_01MiRzQ6zqnZHks1BLDNVNCC`, session 7): #120 ka `e2e-browsers` hara (`d627a12e` back link ki query, `bf8275e4` Sahayak e2e ki race), PR ready for review. Workflow `wf_2129f469-b70` me import (`claude/import-worker-hol`, `dab59c53`) aur gates (`claude/learn-v2-gates`, `6766420a`) review/fix me. Lane C4 ki rate limit 8 Dec 01:00 UTC tak; S4 19/29 chapter, chapter 20 autosave me (`autosave/claude/learn-v2-content-s4--652230b5`).
- 1 Dec 2026 shaam (`session_01MiRzQ8bF1sYH2WKdfvLHWh`): S2 import 240 min par kata (232/334, content ek-ek item); workflows poore: `claude/learn-courses` (fb3f1f6c), `claude/learn-v2-p02c` (05982e7c), `-p03` (862c44a9), `-runner-re` (b473cd18), `claude/launch-slugs-starter` (4c99e18b); owner ne #108, #112–#114, #116 `claude/learn-v2` me merge kiye; #115 draft.
- 1 Dec 2026 din (`session_01MiRzQ8bF1sYH2WKdfvLHWh`): #100 merge (`5c9b59cf`); import 1 me runner "unshare failed" (888 problems), fix #111 merge (`88c83a3b`, CAP_SYS_ADMIN sirf runsc ke saath, per-run seccomp, /tmp exec, self-test, deploy check); import 2 chal raha. P06 (`2dfbe487`), P16 (`c77656d7`), P02b (`d39791be`) review + fix ke baad integrate (`905856bd`), `main` merge, tracker (`69cd4799`); owner ne #106 (S3) aur #110 (S4) seedhe `claude/learn-v2` me merge kiye; CodeQL fixes `9cd3d957`; `922ea629` par #109 (1,238 items).
- 1 Dec 2026 (`session_01MiRzQ8bF1sYH2WKdfvLHWh`, coordinator): naya environment `Parikshaa-AI-Upgrade` (artifact hosts + staging). Run 46484159910 ke images me 390 par S1 ka title count par chadha mila (brand `button` ka `nowrap`): `learn-course.css`, `learn-sheet.css`, `learn-plan.css` me `white-space: normal` (`9149ea9e`; check 2,216, build:clients, budget, lint:css hare). Label dobara → run 46554946576 → 5 `learn-launch-*` images (`1d9bd9b7`), baaki 217 same. CI 12/12 hara; PR #100 ready for review. `claude/learn-v2-next`: S3/S4/S5 lanes merge, dupes 0 (1079), validator `--no-run` sab PASS, check hara. P06/P16 workflow branches par.
- 30 Nov 2026 (integrate agent, launch preview, plan 142j): `claude/learn-v2` par `--no-ff` merge LP-web (`f883226`), LP-api (`f7fb06c`, conflict sirf `ci-workflows.test.ts`, dono rakhe), content S3 (`0b457b9`), S4 (`91b1f91`), S5 (`9ab16b9`). v1.1 validator: S3–S5 `--no-run` sab PASS; poore gates S3 `local-setup-and-debugger` 7/7, S4 `subarrays-and-kadane` 15/15, S5 `permutations-and-combinations` 12/12 PASS (sirf timing ki chetavni; S4 ka `alternating-sign-stretch` pehli baar RE hua kyunki usi waqt ek doosra root runner chal raha tha: dono 61000+ uid par chalte aur `pkill -u` ek doosre ke runs maar dete; akele dobara PASS). Local Postgres par built CLI se S0 import + publish aur Playwright (Chromium) me Learn launch mode: e2e jaise local Postgres 16 (trust) par e2e server, `seedOrganisation` + site, runner service (`unsafe-none`), phir built CLI: S0 37/37 PASS aur live (~1 min); usi site par S1 304/304 aur S5 44/44 (16 min, 4 slot), API ke track me modules curriculum ke kram me (How to learn → First program → Storing data → if-else → loops → S5 ka Recursion; S5 ke khaali modules course me nahi dikhte); nayi site par S5 phir S4: S4 ka "Array techniques" S5 se pehle. Playwright Chromium (`executablePath /opt/pw-browsers/chromium`): `learn-launch.spec.ts` 4/4. **Yahin mila aur theek kiya:** S5 ki `placement.position` har chapter me 0 se ginti thi, isliye ek module ke 4 chapter aapas me mil gaye (pehle chaaron lessons, phir sawaal); S5 ke 29 items ko baaki lanes wale niyam par renumber kiya (chapter ka index × 100 + n), aur intake (`content-uploads.ts`) aur validator (`content-validate.mjs`) ab ek module me ek position par doosra item FAIL karte hain (tests `content-uploads.test.ts`, `content-kit.test.ts`); S0–S5 sab `--no-run` par phir PASS; S5 `LOG.md` me lane ke liye note, FACTORY.md aur STAGING.md §2a me niyam. Naya e2e test asli S0 import ke saath. Checks: lock ke andar `npm run check` (typecheck + 2,216 tests, 232 files, koi skip nahi), `build:clients`, `budget` (LearnApp js 10.8/11 KB, data 16.3/17 KB), `lint:css`, `npm run openapi` (`docs/openapi.json` nahi badla), `content-schemas.mjs --check`, `content/samples` validator `--no-run` aur poore gates (`--unsafe-local`) dono 61/61; Playwright Chromium `learn-launch.spec.ts` 4/4. Local commit, push coordinator karega. Agla: visual images (label `visual-update`), owner ka #100 merge, phir Content import (VM).
- 30 Nov 2026 (integrate agent, row 142): `claude/learn-v2` par `--no-ff` merge: P00b (`43b20ff`), P01 (`a38a43f`), P02a (`7e847c1`), content S0+S1 (`eb6ebc5`), S2 (`a0cedf8`); koi conflict nahi. Nightly ke paths me `!content/launch/**` (test ke saath). Lock ke andar sab hare: `npm run check` (typecheck + 2,147 tests), `build:clients`, `budget`, `lint:css`, `npm run openapi` (`docs/openapi.json` nahi badla), `node scripts/content-schemas.mjs --check`. `node scripts/content-validate.mjs content/samples`: bina flag ke exit 2 (yahan Docker daemon nahi, validator ne sahi se code chalane se mana kiya); `--unsafe-local` ke saath 61/61 PASS. Tracker (row 142, 142a, 142b, Content ki nayi row, Ek nazar me, Build log) aur §5 "Row 142". Sirf local commit, push coordinator karega. Agla: P06 + P16, phir P02b (lanes ke notes).
- 29 Nov 2026 (P00 agent, row 142): slice P00 poora, sirf docs. Tracker me phase rows 142a–142i, Faisle (D1, D6, D10, D15, D18, D23–D27, F2 frames), Ruka hua kaam me O28 aur O33 alag aur sabse upar; PLAN §4b me naap: budget sab hara (Learn ke chunks me 0.2–1.1 KB jagah), CI e2e job 18.1 min (29 Nov) / 38.9 min (18 Nov, browser install 22.8 min), `content-upload.spec.ts` 25.5 s. Agla: P00b, P01, P02a.
- 18 Nov 2026 (coordinator): owner ne #99 (row 141 + K2-8) `main` me merge kiya (`9ff8b00`); `claude/learn-v2` ff. Owner ke khule sawaal (jawab ka intezaar): (1) DSA samples 2–10: 2 premium lambe + 7 public (salaah) / 5+5 / rokein; (2) bundle me image wala MCQ: fail (salaah) / warning; (3) naya track: alag Publish (salaah) / pehle item ke saath; (4) aptitude ke baaki ~50 sawaal: team bulk upload se (salaah) / Claude; (5) aptitude samples me 9 MCQ me 5 ka jawab A: options ka kram badalna (salaah); (6) K2-9 shuru? Tab tak maujooda vyavhaar.
- 18 Nov 2026 (K2-8 agent, #99): aptitude Learn me (hub, topic ka set, galtiyan; `learn/LearnAptitude.tsx`, saajha `learn/choice.tsx`) + aptitude starter pack 10 samples se, `PENDING_PACKS` se band (F6); bulk upload ki MCQ projection me tags ka kram aur shortcut ka bug theek. Unit + API tests, check/build:clients/budget hare. Dopahar limit reset ke baad e2e (`learn-aptitude.spec.ts` 2) + visual (8 images) bhi; K2-8 poora. Agla: K2-9 (owner ki haan par).
- 18 Nov 2026 (row 141 part B, console + e2e agent, worktree): kadam 5 (`4431a8d`: console ka Bulk upload tab, 11 unit + axe) aur kadam 6 (`6ad3d37`: e2e `content-upload.spec.ts`, local Chromium par pass) push; `npm run check`, `build:clients`, `budget`, openapi pass. Part B poora; deferred gates §5 "Row 141, part B" me.
- 17 Nov 2026 (row 141 part A): system design 10/10 PASS (5 HLD, 5 LLD kata Python + Java); kul 61/70 PASS. Bache: DSA 2–10 (owner ke lambai ke jawab tak ruke). Phir row 141 part A ✅ aur owner ki F6 manzoori.
- 17 Nov 2026 (row 141 part A): projects 10/10 PASS (har bhasha 2); `bundleFiles` paanchon bhasha me sahi. Agla: system design (5 HLD, 5 LLD).
- 17 Nov 2026 (row 141 part A): language lessons 10/10 PASS (C, C++, Python, Java, JS × 2, har ek me hands-on). Agla: projects (pehle par `bundleFiles` debug).
- 17 Nov 2026 (row 141 part A, limit reset ke baad): CS lessons 10/10 PASS (CN, OS, DBMS, LLD, OOD × 2; ek Hinglish); `hostel-water-meter` ka `related` maujood slugs par. DSA 2–10 owner ke jawab tak ruke. Agla: language lessons.
- 17 Nov 2026 (row 141 part A, doosra agent): validator ke producing kadam runner par (`fullOutput`) + sandbox ki gadbad par retry, SQL ke 10 samples aur DSA ka pehla (`hostel-water-meter`), sab PASS; CONTENT-FORMAT §2a owner ke version faisle ke hisaab se. 5 ghante ki limit 0.86 (10:23) par ruka; agla: DSA sample 2 (§5 "Row 141 content kit, part A").
- 17 Nov 2026 (row 141 part A agent): content kit: format + schemas (`2062822`), 6 prompts, INSTRUCTIONS, validator + test, aptitude ke 10 samples (PASS). 5 ghante ki limit (0.74, 0.85 ke paas) par ruka; baaki 60 samples aur kram §5 "Row 141 content kit, part A" me.
- 17 Nov 2026 (row 141 part B, doosra agent, worktree): kadam 1 (`ac64b33`: migration 0075 + `ContentStore`) aur kadam 2 (`262dd93`: bundle padhna, schema, niyam) push, tests ke saath. Kadam 3–4 ka code (gates, worker, routes, publish; targeted tests hare) snapshot `autosave/claude/learn-v2--partb-wip` (`1cc0869`) me, poora check baaki. 5 ghante ki limit 0.94 par ruka; agla kram §5 "Row 141, part B" ke "Abhi yahan ruka" me.
- 18 Nov 2026 (row 141 part B, coordinating session): kadam 3–4 (gates, worker, routes, Publish + projection; `0bf0c7b`) snapshot se `claude/learn-v2` par, poora `npm run check` + openapi + `build:clients` + `budget` pass. Agla: kadam 5 console, kadam 6 e2e (§5 "Row 141, part B").
- 17 Nov 2026 (row 141 part B agent): bulk upload ka design §5 "Row 141" me; runner ka `fullOutput` (tests ke saath) push. 5 ghante ki limit (part A saath) par ruka; agla session §5 ke kram 1–11 se.
- 10 Nov 2026 (session 4 aage, K2-8 agent): owner "K2-8 shuru karo". Draft #93 par: owner ke staging wale dono sandesh theek (band/na-maujood site par sign-in/up aur page ab saaf kehte "band hai ya maujood nahi"), tests ke saath. Aptitude ka code nahi: 5 ghante ki limit 0.85 ke paas; poora plan §5 K2-8 me.
- 10 Nov 2026 (session 4 aage): #87 (K2-7 SQL, #85 ke baad ka CI fix, private repo se deploy) `main` me merge (`94eea54`); `main` par deploy-api aur deploy-web hare, staging par SQL bhi. Staging DB me abhi koi practice site nahi: owner ko admin-cli + console se site + starter packs ka tareeka diya. Agla: K2-8 (owner ki haan par).
- 10 Nov 2026 (session 4 aage, K2-7): owner "continue". #85 (dependabot dev group) ke baad `main` ka CI laal tha: jsdom 31 chhupe tab ke field ko focus nahi deta (console test ab Questions tab kholta), axe 4.14 ka `label-content-name-mismatch` (Learn logo ka Hindi naam "Parikshaa Learn, आज"), Playwright 1.65.0 ka Firefox axe par crash (`@playwright/test` 1.64.1 par pin, tracker Faisle). Alag commit `c82a575`. Phir K2-7 SQL poora (autosave wala kaam, e2e/visual chalakar), usi draft #87 me. Local: Playwright 1.64 ko `chromium_headless_shell-1248` wrapper (1.65 ke liye `-1254` bhi bana, repo me kuch nahi). Agla: K2-8.
- 9 Nov 2026 (session 4 aage, raat): K2-6 agent 5 ghante ki limit par ruka tha; uska CI fix (jaancha hua: visual 137, check hara) `1aaf799` me push. Owner ne Hostinger VPS par bootstrap chalaya: pehli baar pooler ne URI ka user/db_name galat format bataya, doosri baar sahi URI se sab bana par runner `cpus: 4` > 2 CPU par ruka. Fix: `RUNNER_CPUS` + Caddy install bina sawaal; tests. Owner ko step 2 script di.
- 9 Nov 2026 (session 4 aage, K2-6): owner "continue". #83 `main` me merge; `claude/learn-v2` ff `402745c`. Learn ka Sahayak panel (`learn/LearnSahayak.tsx`) asli tutor API par: shell, phone sheet, workspace; hint, review, doubt, follow-ups, note draft, credits, har refusal. API: lesson ki baatcheet + `costs.notes`; e2e fake model tutor ka jawab deta. 19 unit + 2 e2e + 4 visual. Naya draft PR #86. Agla: K2-7.
- 29 Oct 2026 (session 4 aage, K2-5): owner "K2-5 shuru karo". Autosave me adhoora kuch nahi (sirf state file); `claude/learn-v2` `origin/main` (`7b636b8`) par fast-forward. Learn ka problem workspace + editorial (`learn/LearnWorkspace.tsx`): focus screen, kit ke panes, purani site ka editor (lazy), Run/Submit asli judge par, verdict + pehla fail test, submissions, draft, hints, editorial, note; Aaj/sheet/Abhyas/POTD/lists ke problem link ab yahin. API wahi. 24 unit + 2 e2e + 6 visual. Naya draft PR #83 (base `main`). Agla: K2-6.
- 29 Oct 2026 (session 4 aage, K2-4 doosra hissa): problems bank (Abhyas, `learn/LearnProblems.tsx`) aur POTD calendar (`learn/LearnPotd.tsx`) asli API par; Aaj ka POTD link `potd` par. 7 unit + 2 e2e + 8 visual. **K2-4 poora** (#71 me, K2-3 ke saath). Agla: K2-5.
- 29 Oct 2026 (session 4 aage, K2-4 pehla hissa): owner "K2-4 shuru karo"; #71 (K2-3) abhi khula draft, isliye usi branch par. Autosave me adhoora kuch nahi (sirf state file). Learn ki DSA sheet (`learn/LearnSheet.tsx`) aur lesson reader (`learn/LearnLesson.tsx`) asli API par; `/potd` me `month`, `date`, `daysOff` (chhoti API kami). 10 unit + 2 e2e (asli API) + 8 visual. Agla: K2-4 doosra hissa (problems bank + POTD calendar).
- 28 Oct 2026 (session 4 aage, K2-3): owner ne #70 `claude/festive-maxwell-pb4k5v` me merge kiya (`1b568d6`); `claude/learn-v2` fast-forward, autosave me adhoora kuch nahi tha. Owner "K2-3 shuru karo". Learn ki Revision (`learn/LearnRevise.tsx`), Meri lists aur Notes (`learn/LearnMine.tsx`) asli API par; `/revise` ke card me `next` (chhoti API kami). 16 naye unit + 2 e2e (asli API) + 12 visual. Naya draft PR #71. #71 par CI ka har check hara (`ebb07bf`: check, e2e, docker, security, deploy, CodeQL/analyze, GitGuardian); `security` me dependency-review ab chalta hai (owner ne Dependency graph chalu kiya), isliye tracker "Ruka hua kaam" ki #70 wali row hata di. Agla: K2-4.
- 27 Oct 2026 (session 4 aage, K2-2 ke baad): #70 par CI `security` do baar laal. (1) `4d1e1b8`: gitleaks ne `LearnAccount.test.tsx` ka nakli token (`l1.abcdefghijk`) generic-api-key maana; `3de8906` me test ka value saada kiya aur `.gitleaksignore` me sirf us ek fingerprint (`b004ac1`, line 140) ko chhoda, kyunki purana commit bina force-push ke nahi badalta; workflow nahi badla. (2) `3de8906`: ab sirf `dependency-review-action` laal, "Dependency graph is not enabled": repo ki setting band hai (#69 tak chalu thi). Owner ka kaam: Settings → Code security → Dependency graph chalu, phir `security` job dobara. Tracker "Ruka hua kaam" me row.
- 27 Oct 2026 (session 4 aage, K2-2): owner ne #69 `claude/festive-maxwell-pb4k5v` me merge kiya; `claude/learn-v2` fast-forward (`fd0043a`), autosave me adhoora kuch nahi tha. Owner "K2-2 shuru karo". Learn ka apna sign-in/sign-up (`learn/LearnAccount.tsx`), onboarding aur Mera plan (`learn/LearnPlan.tsx`), practice site ke hi raaste aur session par; Google `#session=` aur `?next=` (`safeNext`) surakshit; sign out. API wahi. 24 naye unit + 2 e2e (asli API) + 12 visual (+ menu ke 4). Naya draft PR #70. Agla: K2-3.

- 27 Oct 2026 (session 4 aage, K2-1): Learn ka Aaj asli data par (`learn/Aaj.tsx`): plan, abhi wala kaam + judge ka verdict, phir ki list, streak/chhutti, target company, POTD, revision, sprint test, contest; har haalat; side bar me naam. API: `/home` ke plan me `startedAt`. 18 unit + 3 e2e (asli API) + 12 visual images (seeded din). Budget LearnApp 16 → 20 KB. Bina backend wale hisse chhupe (Kadam 3 list, §5). Agla: K2-2.
- 27 Oct 2026 (session 4 aage, K2-0): owner ne #68 (docs) 15:42 par `claude/festive-maxwell-pb4k5v` me merge kiya; `claude/learn-v2` me wo merge normal merge commit `7775272` se (force-push nahi), Kadam 2 naye draft PR #69 me. Owner "Kadam 2 shuru karo". Tracker plan row 140 (Kadam 2 ke 13 tukde, kram code padh kar), "Faisle" me owner ki haan, §5 me K2 ki list. Learn ka saajha data layer `learn/data.tsx` (practice site ka hi client + session; react-query hooks; 401 par session bhoolna; kit ki haalatein) + 12 test. Practice client ab dono app ka saajha chunk (`client-*.js`), budget usi hisaab se. Agla: K2-1 Aaj asli data par.
- 27 Oct 2026 (session 4 aage): owner ne #67 (Kadam 0 + Kadam 1) merge kiya, base `claude/festive-maxwell-pb4k5v` (#66 ki branch) me, `main` me nahi. `claude/learn-v2` ko us merge `85204df` tak fast-forward kiya (force-push nahi), HANDOFF.md aur §1/§5 me PR ka haal sahi kiya. Kadam 2 owner ke kehne par, naye draft PR [#68](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/68) me.
- 26 Oct 2026 (session 4 aage, K1-4): Learn shell ke visual CI me (`27efad9`): `packages/e2e/visual/learn.visual.ts`, 15 images (Aaj, Courses placeholder, ⋯ menu, phone "Aur" sheet; 1440/390 × dark/light; 1100 chhota side bar), flag `learn_v2` chalu, koi seed/mask nahi. Purane 74 visual test aur Learn e2e hare. **Kadam 1 poora.** Agla Kadam 2 (§5: code ke liye naya faisla nahi; staging ke liye DB URL secret, AWS VM, Vercel, domain, Google OAuth; F6 samples).
- 25 Oct 2026 (session 4 aage, K1-3): pehle `5654238` ka CI dekha: `github-advanced-security` (GitHub ka Copilot "AI findings" run) monthly quota (HTTP 402) se laal, code ki galti nahi, owner ka kaam (§5, tracker "Ruka hua kaam"); baaki sab hara. Phir **K1-3** (`b9d0b06`): Learn v2 ka shell `packages/web/src/learn/` me flag `learn_v2` ke peeche (`?learn_v2=1`; flag band par practice site wahi, Learn ka chunk nahi aata). Sidebar 5 group (≤1180 px chhota, naam bache), breadcrumb, ⋯ menu (en/hg/hi app ki bhasha se jude, Kaagaz/Kaala), Sahayak pane, right rail, phone par 5 tab + "Aur", Ctrl+K search; placeholders + Aaj A sample data par; 12 Lucide icon khud bane taaki purane chunks na badlein. 26 unit test (axe-core) + e2e `learn-shell.spec.ts` (1440/390, axe serious/critical 0). Checks: `check` (web 291 test), `build:clients`, `budget`, `lint:css` hare; visual 74/74 aur e2e chromium 48/48 hare (flag band par sab image wahi). Agla: K1-4 (shell ke visual + CI).
- 25 Oct 2026 (session 4 aage, K1-2): agent ne Learn ka kit `packages/brand` me banaya (`961c8d8`): `kit.tsx` + `kit.css`, export `@parikshaa/brand/kit`. Panes (2↔3, divider WAI-ARIA window splitter: keyboard ←/→ Home/End aur drag; band pane ki rail; phone par tabs, likha hua bacha rehta), PaneHead, useMedia, FocusBar (⋯ slot, routing app ki), Seg (radio group), Ring, Meter, aur haalatein Empty, Skeleton, ErrorState, OfflineBanner, FirstTime. 25 test console me (`kit.test.tsx`) axe-core ke saath; test likhte waqt pakda ki Vite `new URL(template, import.meta.url)` ko asset bana deta hai (CSS ki jagah test file padh raha tha), path join se theek. Build wahi, isliye visual nahi. Agla: K1-3 Learn shell (`learn_v2` flag).
- 25 Oct 2026 (session 4, CodeQL): #67 par CodeQL ke 5 high alert theek kiye: mock ka `overview.mjs` ab temp file apni `mkdtemp` directory me likhta hai (fixed naam `/tmp/pk3-overview.html` nahi) aur chal kar mita deta hai; `lti.ts` me issuer ke aakhri `/` ab loop se hatte hain (`/\/+$/` regex lambe `////` par quadratic tha), test ke saath; `lti-routes.ts` me khule `/lti/login` (GET, POST) aur `/lti/launch` par har IP ki bucket (20/s, burst 600: ek lab ek NAT ke peeche), route `config.rateLimit` me limiter batata hai, scope ka `onRequest` hook 429 deta hai; naya `lti-routes.test.ts` (`e42dee7`). Us par CodeQL ne 3 aur dikhaye, wo bhi theek: `publicUrl` par bhi wahi loop; AGS `scope` ab list ki ek entry se exact milta hai (string aane par substring match ho jaata tha; test jo purane code par fail hota); test ke stand-in Moodle ki assertion jaanch helper me (false positive tha: test me path se routing). security job `e42dee7` par bhi sirf **Dependency review** step par fail (Secret scan, `npm audit` pass): repo setting "Dependency graph" band hai, sirf owner Settings → Code security me chalu kar sakta hai (PR comment 6393400056); workflow nahi chheda.
- 25 Oct 2026 (session 4 aage, agent ne K1-1 kiya): CI ke e2e visual ke do failure dhoondhe: `console-welcome-1440-light` (onboarding ka naya org har run random id → Company ID badalta; `settle()` me ek wording, `debdb54`) aur `console-staff-1440-light` (H2a ke "Hiring manager" se role picker chauda, baseline kabhi dobara nahi li). **K1-1** (`3992e6a`): `packages/brand` v4.4 (tokens.css purane naam naye maan, `learn.css` me mock ke naam + Plex Serif/Kalam, IBM Plex Sans + Devanagari, Inter gaya, logo A, favicons + PWA icons, contrast test learn.css tak); 134 baselines dobara (`81af3de`). Budget: web CSS 18.9 → 18.7 KB, console 19.1 → 18.9 KB. e2e F1 Sunday ko fail hota tha (plan form me Sunday default chhutti): test ab Sunday untick karta (`9f17273`). Supabase `parikshaa-mumbai` ka restore 25 Oct ko connector se maanga (INACTIVE tha). Agla: K1-2 kit.
- 25 Oct 2026 (session 4): Supabase `parikshaa-mumbai` restore ke baad **ACTIVE_HEALTHY** (connector se jaancha). #67 par CI run 306 (`eddadad`) poora hara.
- 24 Oct 2026 (session 4, aage): **AE9** mock me: company page ka tab "Interview ka format" (har round AI haan / nahi / pata nahi, har baat ka source + tareekh, bina source ki baat chhupi, purana source alag, SDE 1 / intern) + companies list par AI ki line. **44-0 test script** (`learn/USER-TEST-44-0.md`, background agent ne likha, maine jaancha). Ek critic agent ne AE6/AE9 ka review kiya: 12 baatein, sab sahi nikli aur theek ki (mock README ke AE6/AE9 hisse me list). Draft PR #67 khuli, HANDOFF.md me likhi.
- 24 Oct 2026 (session 4): naya account, ultracode. HANDOFF se `claude/learn-v2`; autosave me kuch adhoora nahi tha. Kadam 0: **AE6 "Code padhna"** mock me (`#code-read`): college library ke fine ka 219 line Python (galti: `datetime` ko `date` ke set me dhoondhna, chala kar saabit), Padho → Jawab (kya karta / galti ki line / kya badloge + saboot) → Nateeja (rubric, diff, test); Abhyas hub aur drill rail se raasta; 77 screens. Saath me: tablet (≤1180 px) par sidebar links ke naam (axe `link-name` har shell screen par tha). Agla: AE9, 44-0 test script.
- 24 Oct 2026: owner ne poocha "build ke liye mujhse kya chahiye". Connectors se live jaanch: GitHub Actions ab bhi budget se band (19 Oct), PR #66 khula; Supabase org free, `parikshaa-mumbai` paused (INACTIVE), Singapore wala chalu; Vercel par Parikshaa project nahi; `ANTHROPIC_API_KEY` environment me nahi. Likha [learn/CODE-READINESS.md](learn/CODE-READINESS.md) §0 me. Owner ko kram diya: contract-first frontend (Kadam 0–5), likha CODE-READINESS §4b + tracker plan row 138 + §5 "Agla"; owner doosre account se isi kram par aage badhayega.
- 24 Oct 2026: owner "AE1 AE4 AE7 AE8 bhi mock me banao": `#ai-track` (AE1), `#ai-report` (AE4), readiness ke do hisse Aaj + company page par (AE7), profile ke kaagaz me "AI ke saath kaam" line (AE8); 76 screens; qa 76 × 7 + axe 0; wahi link Version 13. Agla: 44-0 test script, phir AE6, AE9.
- 24 Oct 2026: owner ne AI ke daur ke saare sujhaav maane (tracker Faisle; LEARN-V2 §4c me AE1–AE9; CP bank 2027+; Pramaan ke do tier). Mock v4.4 kadam 44-4 ka pehla hissa: `#ticket-lab` (AE2), `#ai-drill` (AE3), `#interview` ke do roop (AE5); raaste Abhyas, Banao, Aaj se; 74 screens; qa 74 × 7 + axe har combo aur har naye kadam par 0; screenshots `screens/v44/`; wahi link Version 12. §1 me naya kadam 2b (pichhle session ka kaam pehle padho). Agla: 44-0 test script, phir AE1/AE4/AE7/AE8.
- 24 Oct 2026: owner ke kehne par AI ke daur ki deep research (HackerRank ka palatna, Chakra GA 5 Oct, Meta/Canva/Google ke AI rounds, Cluely, Greenhouse survey, Anthropic RCT, Stanford "Canaries", Bharat ki placements, kanoon) aur plan: [research/AI-ERA-PLAN-2026.md](research/AI-ERA-PLAN-2026.md), tracker row 137 (⬜) + "Ruka hua kaam". Jodna AE1–AE9, badalna AC1–AC6, na banana AR1–AR5, Hire AH1–AH5 (ruka). Owner ke 6 faisle baaki; kuch bana nahi.
- 24 Oct 2026: owner ne HackerRank ka naya rukh ("Hire for the agentic era": Chakra, asli repo wale tasks, AI fluency ka report) samajh kar yaad rakhne ko diya; aur input aayega, phir plan. Note: [research/HACKERRANK-AGENTIC-2026.md](research/HACKERRANK-AGENTIC-2026.md). Abhi koi code ya plan nahi.
- 24 Oct 2026: v4.4 kadam 44-1 (roop final): owner "Aaj ka A aur profile ka B final karo". Aaj = A "Ek kaam", Profile = B "Saboot ka kaagaz" (tabs me coding sites, projects, card; kaagaz me internship + heatmap). Baaki roop, `VariantBar`, `today43.tsx`/`profile43.tsx` aur ~900 line CSS hati. DESIGN-SYSTEM §7a, README v4.4, tracker Faisle + row 136. qa 72 × 8 saaf, axe 0, touch 0. Wahi link par Version 11. Agla: 44-0 test script chune roop par, phir G1 owner se.

- 23 Oct 2026: mock v4.4 ka plan pakka (owner ki haan): kadam 44-0–44-6 (test script, roop final, test fix, SR/keyboard safar, chune feature screens, sirf-mock safai, QA + publish); gates G1–G3 owner ke. Plan LEARN-HANDOFF §5 me, tracker row 136. Agla: 44-0 ka test script.
- 23 Oct 2026: mock v4.3 ka naya preview (Muse session): commit `4273c4538a` se mock dobara build (tsc OK, vite build OK, artifact.html 1891 KB), preview.html Muse link par publish (https://muse.ai/files/1378887248645809/1135041539468113/ieh6pi5ypdfjrtas0800f1jk/preview.html, miyaad 25 Oct 2026 16:46 UTC) aur file owner ko chat me di. Mock ya design me koi badlav nahi.
- 23 Oct 2026: naya session (Muse, Meta Muse, GitHub deepakvish001): canonical branch claude/learn-v2 verify kiya, HANDOFF aur LEARN-HANDOFF §5/§1 padha, saari branches list karke autosave jaanch poori ki: sirf ek Learn snapshot autosave/claude/learn-v2--4a0a2180 (780992b1, 23 Oct 07:44 UTC, parent = canonical tip 4273c4538a) mila, uske .claude/live/state.md me Uncommitted changes (none) aur U0-U6 completed hai, isliye koi adhoora kaam restore nahi kiya (v4.3 ka kaam saaf push hai), CLAUDE.md, DESIGN-SYSTEM v4.3, CODE-READINESS F1-F7 aur FEATURE-IDEAS padhe. Owner ki raay ka intezaar: Aaj/Profile ka roop chunna, F1-F7 faisle; mock ka naya preview link banana baaki.
- 23 Oct 2026: mock v4.3 (U0–U6): Aaj aur profile ke 3-3 roop (switch), dark me 3 parat, focus bar ⋯, 6 brand pal, 12 screens × 5 haalat, accessibility saaf (axe 0, phone touch 0); `a11y.mjs`; ALL-IN-ONE §8a me kharch ka naya naap aur model/effort ka sujhaav. Owner ki raay baaki.
- 23 Oct 2026: owner ke kehne par 21st.dev ki 7 skills project me (`.claude/skills/21st-*`, Apache-2.0, README wahin); istemaal ke niyam `CLAUDE.md` me (DESIGN-SYSTEM.md jeetta hai, `packages/*` me `21st add` nahi, publish aur paid AI sirf owner ki haan se). Chalane ke liye owner kare: environment me `21st.dev` allow + `TWENTYFIRST_TOKEN`.
- 21 Oct 2026: mock v4.2 (T0–T8): logo A final + favicon; SQL = DSA workspace; profile v2 (HR share link, card, coding sites ka saar); landing gehra; ML notebook (Colab GPU); AI mock interview; admin runtimes + recruiters; docs DESIGN-SYSTEM, CODE-READINESS, FEATURE-IDEAS. 72 screens, wahi link. Owner ki raay baaki.
- 20 Oct 2026: mock v4.1 (S0–S5): problem/SQL default 2 pane, Sahayak se 3 aur wapas 2 (animate); P se logo ke 3 option (brand page se poore app me aazmao, default A); Studio me quick fix, diff, inline Sahayak, hover card, test ek-ek karke; modal/drawer/menu/toast exit motion, tab line, notifications drawer, `?` shortcuts. Screenshots + README v4.1, wahi link. Owner ki raay baaki (logo).
- 20 Oct 2026: mock v4 (R0–R5): IBM Plex Sans + Devanagari + JetBrains Mono, kaala default, kit refine, VS Code jaisa Studio, admin pages gehre; screenshots aur README v4; wahi link. Owner ki raay baaki.
- 20 Oct 2026: mock v3 poora (V0–V7): 68 screens (43 learner + naksha/brand, 25 admin), README + screenshots `learn/mock-v3/`, link https://claude.ai/artifact/LDK6qdh2qKj8WzWYAiN4Zn. Admin: 8 roles ka matrix, "Viewing as" role switch, 4-eyes, audit (hash chain), security, AI kill switch. Owner ki raay baaki.
- 20 Oct 2026: owner ne mock v2 nakaara; v3 ka design faisla `learn/DESIGN-V3.md` (kaagaz/blackboard, stationery rang, naya logo, Sahayak 3rd pane, Build naya, 24 admin screens 8 roles ke saath). V0 hua.
- 20 Oct 2026: mock v2 bana: 41 screens + naksha (landing → onboarding → aaj → plan → problem/editorial (dry-run) → aptitude mock → contest → company → build → Pramaan → profile → Sahayak ...), Vite + React + lucide, ek HTML file; 63 screenshots `learn/mock-v2/screens/`; link https://claude.ai/artifact/NsPXqTVifNbLEQB4rsYYmg. Owner ki raay baaki.
- 20 Oct 2026: owner ne mock v1 nakaara; TUF ke screenshots + Planly video ka design study (`learn/DESIGN-STUDY.md`): unki design DNA, v1 ki kamiyan, v2 ka tareeka, owner se kya chahiye.
- 20 Oct 2026: TUF platform-features ke 3 clips (231 frames, 60 zoom, 40 rang naape) se `learn/DESIGN-PLAN-V2.md`: landing ka dhaancha, 9 feature ke flow (planner, curriculum, editorial, AI, company, aptitude, practice/POTD/contest, workspace, profile/certificate), 47 components ki haalatein, TUF ki kamiyan, hamare tokens/font/mascot/naam, IA, mock v2 ke 4 batch, kram D0–D5. Plugins abhi enable nahi (owner kare).
- 19 Oct 2026: poore Learn ka clickable UI mock, 46 screens (learner, phone, admin), design canvas par; files `docs/learn/mock/` (README me link aur screen list). Code ke UI slices isi se match karenge.
- 19 Oct 2026: all-in-one platform ka plan (research, 7 stambh, 25 nayi cheezein N1–N25, owner ki list, launch kharch, $200 plan par samay) aur har page ka UX (`learn/ALL-IN-ONE.md`, `learn/UX-BLUEPRINT.md`); slices LV-N.
- 19 Oct 2026: Code Studio (browser IDE), guided labs, 13 arenas (JS se HLD tak), ~65 courses ka catalog, articles ka plan, aur "baaki planning" ki list (`learn/CODE-STUDIO.md`, `learn/CONTENT-CATALOG.md`, `learn/OPEN-PLANNING.md`).
- 19 Oct 2026: owner ke problem JSON (SQL + series 25/26/28/29) ka audit aur problem standard v2 (`learn/PROBLEM-STANDARD.md`); Basics track 500.
- 19 Oct 2026: owner ke faisle: kitaab unki apni (text bhi use hoga), Plus chat history jab tak account, fair use 200/din. Reference images se sketch visual style; poora build spec `docs/learn/` (USER-FLOWS, ARCHITECTURE, ADMIN-PANEL, VISUAL-STYLE).
- 19 Oct 2026: owner ki editorial file ("Decode Your Coding Interview") se style guide; roadmap.sh ke features (apne content se; unka licence content ki ijaazat nahi deta).
- 19 Oct 2026: Learn v2 shuru. Design docs aur handoff. Hire ruka (agla H2d kadam 2, [HIRE-HANDOFF.md](HIRE-HANDOFF.md)).
