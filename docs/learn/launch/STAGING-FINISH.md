# S0–S5 staging par poora: plan (3 Dec 2026)

Owner ke 3 Dec ke faisle (LH:470–484) ko kaam me badalne ka plan: kaun si lane kya banayegi, kaun si file kiski hai, kis kram me
chalegi, editorial ka naap, aur staging par Claude ki jaanch. Ye file read-only plan workflow `wf_ef6be4bf-485` se bani
(5 readers: editorials, Hinglish, pictures + design, free + AI, staging; phir ye plan). Line numbers HEAD `522f9aff` ke hain
(`brand/src/markdown.tsx` ke `fdaaee54` ke, 142s ke baad).
Chhote naam: T = `docs/PREP-TRACKER.md`, LH = `docs/LEARN-HANDOFF.md`, PLAN = `docs/learn/launch/PLAN.md`,
NU = `docs/learn/launch/NEXT-UI.md`, GL = `docs/learn/launch/GO-LIVE.md`, ES = `docs/learn/EDITORIAL-STYLE.md`.
Scratch naap (repo me nahi): `/tmp/claude-0/-home-user-Parikshaa-AI-Upgrade/a1f909b7-010a-5e7e-8817-42b53db515d4/scratchpad/plan/`
(`ed_words.py`, `ed_rows.json`, `cov*.py`, `vis.py`, `probe.mjs`, `sweep.mjs`).

## 0. Seedha jawab

- **Do dhaara, saath-saath:** (1) **platform** (Claude): jo bana hai use staging par poora aur mock jaisa karna, 3 waves me,
  har wave me 5–8 lanes parallel. (2) **content** (owner ke writers): Claude har topic ka brief deta, writers likhte,
  Claude gates chala kar staging par daalta.
- **Ye plan 3 Dec 15:35 ke do naye faislon par chalta** (LH:482–484, plan workflow shuru hone ke baad aaye):
  - faisla 9: Claude PR khud `main` me merge kare, CI hari hone par, PR ke raaste. Seedha push nahi.
  - faisla 10: content owner likhwayega. Isliye editorial dobara likhne wali Claude lanes **hata di**. Unki jagah
    "writer's brief" lanes (1G, 2G, 3E) aur "rich format" lanes (1D, 2E, 2F, 3C, 3D) hain. Owner ka 8–10k ka niyam ab brief
    aur gates me hai (§6). Agar owner phir kahe ki Claude likhe, to taiyaar Plan B §10 me hai.
- **Kram:** wave 0 (142s bana `36262feb`, #135; renderer loop fix) → wave 1 (8 lanes) → staging + jaanch → wave 2 (8 lanes) → staging + jaanch →
  wave 3 (5 lanes) → poori jaanch (§9) → owner staging par test kare → feedback rounds → baad me S6–S12 → baad me production.
- **Andaaz (pakka nahi):** waves 1–3 me ~6–8 kaam ke din. Asli rok account ki usage limit hai, code nahi (§2.6).
  Content ka samay owner ke writers par hai: S0–S5 ke editorials dono bhasha me ~32.8M shabd (§6.4).
- **Owner ke paas sirf:** O28 ki pushti (pictures ka bucket), writers ka budget aur log, aur public launch ki cheezein.
  Puri list §8 me.

## 1. Abhi ka haal (naapa hua, 3 Dec)

| Cheez | Naap | Source |
|---|---|---|
| Staging content | 1,792 launch items (120 lessons, 1,672 DSA problems) + 198 hands-on = `dsa-cp` me 1,990 items, 24 modules, **0 locked** | `GET /api/practice/demo/tracks/dsa-cp` |
| Hinglish source | 1,792/1,792 items me `translations["hi-Latn"]`; 841/841 quiz sawaal; 198/198 hands-on; 1,672 `editorial.hg.md` | `content-localize.test.ts:456-537` |
| Hinglish staging par | **0**: live rows ka `translations = {}` (`content-uploads.ts:1077`, `:1107`) | H3 baaki |
| UI ki bhasha | Learn ka chrome Hinglish default: "Sign in karo", "Shuru karo" (`learn/text.ts:5-66`; 915 `Tri` strings, 20 files) | browser sweep, 12 pages |
| AI | "Sahayak" 12/12 pages par, "coming soon" 0/12; staging par `ANTHROPIC_API_KEY` nahi, isliye har AI action error deta | sweep; `sahayak.ts:216-223` |
| Plus/paywall | `plus_enabled` band (`prep-plus-store.ts:42`), sab khula. Par Sahayak ka "Get credits" link `/plus?learn_v2=0` (`LearnSahayak.tsx:175`, `LearnWorkspace.tsx:747`) device ko Learn v2 se hamesha ke liye bahar kar deta (`flag.ts:47-49`) | free-ai reader |
| Editorial lambai (EN, code ke saath) | min 1,175 · median 2,978 · p90 4,285 · max 6,312; **8,000+ wale 0/1,672** | `ed_words.py` |
| Pictures | `[[img:]]` 0, picture files 0. Visuals: 1,672 DSA `trace@1` (frames sirf `{min,max,sample}`), 112 lesson `frames@1` (909 frames, poore likhe), 14 `kind: table` | `vis.py` |
| Jo learner dekhta | DSA dry run: sirf alt line. Lesson dry run: alt + numbered captions (142p). **14 tables sirf alt** (`content-publish.ts:130`, naya bug). Koi drawing nahi | pictures reader |
| Tables | 0 `<table>`; 5/6 sweep wale lessons me pipes (142s bana `36262feb`; staging par #135 ke merge ke baad) | sweep |
| Lesson design | section ki `kind` publish par gum (`lessonBody`, `content-publish.ts:293`); `##` → `<h4>` (`markdown.tsx:285`); code sirf `<pre>` | pictures reader |
| Editorial design | problem pane ke ~40% me; `[[code-tabs]]` 3 fenced blocks ek ke neeche ek (`content-publish.ts:154`) | pictures reader |
| CI | `main` run 47121784689: `e2e` fail, `e2e-ops` cancel; deploy phir bhi hue (CI deploy nahi rokta) | `gh api` |
| #135 | draft, head `fdaaee54` (142s + docs), `mergeable_state: unstable` | `gh api`, 3 Dec ~16:00 |

## 2. Kaam kaise chalega

1. **Har lane = ek workflow, apne git worktree me.** Worktree `/home/user/wt/<lane>`, branch `claude/lv2-<lane>`
   (jaise `claude/lv2-1a`), `claude/learn-v2` ki us waqt ki HEAD se. Workflow: build → 3 review (sahi/galat, UI ya API,
   asli content par sweep) → fix. Agents commit nahi karte; lane ka lead commit karta.
2. **Coordinator** (session 9 ya agla) har lane ko `claude/learn-v2` me merge karta, tabhi jab lane me
   `npm run check` pass ho; web lane ke liye `npm run build:clients` + `npm run budget` bhi; API route ya schema badla to
   coordinator merge ke baad `npm run openapi` chalata.
3. **Ek wave me ek file ek hi lane ki.** Neeche har lane ki "owns" list yahi pakka karti. In **saajhi files** ko koi lane
   nahi rakhti; lane apne worktree me jod sakti hai, par merge par coordinator milata hai (sirf jodna, hatana nahi):
   `bundle-budget.json`, `docs/openapi.json` (merge ke baad dobara banti), `docs/PREP-TRACKER.md`, NU, LH,
   `docs/learn/DESIGN-SYSTEM.md`, ye file, `packages/brand/package.json` (`exports`), `packages/api/package.json`
   (`scripts`), root `package.json` + `package-lock.json`, `packages/*/tsconfig*.json` (`include`), `.github/workflows/ci.yml`.
   Lane apne PR note me likhti hai ki use in me kya chahiye.
4. **Seam pehle.** Jab ek lane doosri ka type ya component maangti hai, coordinator wave shuru hone se pehle ek chhota
   "seam" commit `claude/learn-v2` par daalta (sirf types ya khaali export), aur lanes us par shuru hoti hain.
5. **`npm run check` ek container me ek baar me ek** (`flock` lock). Parallel test runs chhoti machine par jhoothe fail dete
   (FACTORY:127; S3 LOG:672–676, load 57 on 4 cores). Lane kaam ke beech sirf apne package/file ke test chalaye.
6. **Usage limit:** ek account par 4–5 workflows ek saath; baaki queue me. Har lane lead har slice se pehle apna
   `rate_limit_event` padhe: five_hour ≥ 0.85 par push karke `send_later` se reset par resume; seven_day ≥ 0.90 par push
   karke ruko (FACTORY:129).
7. **`main` tak:** har wave ke end par (ya jab aapas me jude lanes taiyaar hon) ek PR `claude/learn-v2` → `main`. Jude
   hue badlav (jaise 1A ke callouts aur 1D ka renderer) ek hi PR me jaate hain, warna staging par `[!NOTE]` jaisa kachra
   dikhega. CI hari ho to coordinator merge karta (faisla 9, LH:482). Agar Claude Code ka permission system merge roke
   (LH:446 me aisa hua tha), to owner ko ek line: "PR #N merge karo".
8. **Staging ka ek hi source `main`.** Branch se deploy nahi (us branch ki migrations staging DB par chal jaati, aur agla
   `main` push use mita deta). `main` par har non-docs push khud Deploy API + Deploy pages chalata. Uske baad Claude
   `content-import.yml` dispatch karta (`ref=main`), aur `conclusion` hamesha khud jaanchta (LH:444: run 47037357573 GitHub
   502 par mara tha aur script ko pata nahi chala).
9. **Docs:** CLAUDE.md ka niyam lanes ke liye bhi. Coordinator, 142s ke T chhodne ke baad, "Plan: aage kya banega" me nayi
   rows 142t–142x jodta (§7, F-1), aur har merge PR me rows, "Kahan" aur "Ek nazar me" badalta.

## 3. Rich content ka format v1 (lanes ke beech ka contract)

Ye yahan pakka hai, taaki 1A (publish), 1D (renderer), 1G (writer kit), 2E/2F (screens) ek doosre ka intezaar na karein.
Sab GitHub Markdown ke upar hai: jo renderer ise na samjhe, wahan bhi padhne layak rehta hai.

| Block | Likhne ka tareeka | Learn me kaisa dikhe (mock) |
|---|---|---|
| Note | `> [!NOTE]` phir text | info callout |
| Tip / interview | `> [!TIP]`; lesson section `kind: interview` → `> [!INTERVIEW]` | callout; lesson me "Interview angle" card rail me |
| Galti | `> [!WARNING]`; `kind: misconception` → `> [!WARNING]` | "where people slip" laal card |
| Cheat sheet | `> [!SUMMARY]`; `kind: summary` → `> [!SUMMARY]` | "Cheat sheet" peela callout (`lesson-1440-dark`) |
| Kadam ke cards | `> [!STEPS]` ke andar numbered list, har item `**Title**: text` | numbered card grid ("All four must hold at once") |
| Purane `> **Note:**` | waise hi chalta (ES ka gate inhe ginta) | Note callout |
| Code jodi | ek ke baad ek fenced blocks, alag bhasha (`cpp`, `java`, `python`) | ek CodeTabs: tab bar, line numbers, highlight |
| Table | GFM table (142s) | `MdTable` |
| Dry run / slider | `[[visual:<id>]]` (item ke `visuals[]` me doc) | player: prev/play/next, slider, Table view |
| Picture | `[[img:<id>]]` (item ke `media[]` me, alt EN + HG) | Figure: mat, caption, loading/failed haal |
| Heading | lesson me `##` section, `###` uske andar | lesson par `##` = h2 (bold, bada) |

Callout ke andar paragraph, list, table aur inline code (fenced code nahi). Unknown `[!X]` = saada blockquote (gate warning deta).

## 4. Lanes

Size: S ≈ aadha din, M ≈ 1 din, L ≈ 1.5–2 din (ek workflow, review samet). "Staging" = merge ke baad ka kadam.

### Wave 0 (abhi)

**0A · 142s tables** (workflow `wf_b5896748-56c`; **bana**, `36262feb`, #135 me, LH 15:55 wala bullet). Files:
`packages/brand/src/markdown.tsx`, `base.css`, `packages/api/src/content-markdown*.ts`,
`packages/web/src/components/Markdown.test.tsx`, T, NU, DESIGN-SYSTEM.md. Baaki: #135 CI hari → merge → import S0–S5 (sab
SKIP + reproject, ~4 min, jaise run 47125191719) → GL A5 (`ladder-800` browser me) + screen reader. Done: 0 raw pipe line,
sweep ke 6 lessons me `<table>`.

**0D · Renderer ka loop bug** (coordinator ya chhota workflow, S; LH 15:55: "agla sabse pehla fix"). Jo line ` ``` ` se
shuru ho par fence na ho (` ```a``` text`), `markdown.tsx` `blocks()` me `i` nahi badhta: page hamesha ke liye atak jaata.
Owns: `packages/brand/src/markdown.tsx`, `packages/api/src/content-markdown.ts` (wahi copy, parity test),
`Markdown.test.tsx`, `content-markdown.test.ts`. #135 me hi, ya uske turant baad, **wave 1 ki branches katne se pehle**
(1D yahi files leta). Blockquote ke andar table aur `inline()` ka quadratic power regex 1D me (callouts blockquote hain).

**0B · `main` ki laal CI + Dependabot** (coordinator, S). `main` CI #134 ka `e2e` theek ya re-run. Safe bumps #89, #90, #91,
#92, #96, #97, #98 ek commit me, wo PRs band; #88 (web-push major), #94, #95 (unpdf major) alag. Ye wave 1 ki branches
katne se **pehle**, kyunki `package-lock.json` sab ko chhoota.

**0C · Seam commit** (coordinator, S). `packages/web/src/practice/client.ts` me sirf types: `PlusOverview.ai: "on" | "soon" |
"off"`, `nextHint.soon`, `problem()`/`lesson()` ka optional `textLang`, response me `textLanguage`/`textLanguages`.
Isse 1B aur 1C saath chal sakti hain.

### Wave 1 (0B, 0C, 0D `claude/learn-v2` me aate hi; 142s pehle se wahan; 8 lanes)

**1A · Publish ka text aur Hinglish data** (142r → 14 tables → section kinds → H3) · L
- Learner ko: loop ki state dry run ki list me (`i = 1`); 14 data tables asli table; lesson ke sections callout ban kar
  (cheat sheet, galti, interview); aur har live row me Hinglish (dikhega 1B + 2D ke baad).
- Owns: `packages/api/src/content-publish.ts` (`visualText` :110, table branch :130; `lessonBody` :293), `content-uploads.ts`
  (`#problem` :1061–1077, `write()` :1100–1113, item report me `languages`), `content-reproject.ts`,
  `content-reproject-cli.ts`, `content-text.ts`, `content-gates.test.ts`, `content-uploads.test.ts`,
  `content-reproject.test.ts`, `content-localize.test.ts`, `packages/store/src/content-store.ts` (`LiveTextItem` :1341,
  `liveTexts` :1284) + uska test, `packages/console/src/api.ts` (`ContentUploadItem.languages`, sirf type: console `index-*.js` me ~0.2 KB hi bacha),
  `.github/workflows/content-import.yml` + `scripts/content-import-vm.sh` (reproject ka dry-run input).
- Kaam: 142r (T:636). `visualText` me `kind: table` → alt + GFM table. `lessonBody` section `kind` ko §3 ke callouts me
  likhe (EN + HG). H3 = NU slice 4 + "H2 built" ke 5 notes: overlay `textOf(projectIn(item, built, "hi-Latn"))` se, `built`
  gates ka (`content_items.built`: tests ya `storedTests.samples`), text aur translations ek hi write me; reproject quiz
  (841) aur hands-on (198) children bhi likhe; manifest padh kar 6 tracks + 24 modules ke overlays (missing description
  base se).
- Tests: 142r ke cases; 14 table visuals; callout har kind ke liye EN + HG; NU slice 4 ki list (overlay problem, lesson
  aur har child par; v2 v1 ko badle; doosra run 0 likhe; draft report ho; overlay me tests, MCQ key ya hidden input nahi).
- Staging: dry run → `--write`. Ummeed: 2,711 problem rows (1,672 + 841 + 198), 120 lessons, 6 tracks, 24 modules.
  Agle lesson import se **pehle** reproject, kyunki language rule live `prep_lessons.body` se milata hai.
- Done: API se `?textLang` ke bina har body pehle jaisi, sirf callouts aur tables ka badlav; DB me har row ka overlay.

**1B · Learner API: padhne ki bhasha, AI "coming soon", chhote API kaam** (H4 + AI-soon API) · L
- Learner ko: `?textLang=hi-Latn` par Hinglish; AI actions `403 coming_soon` "Coming soon in paid plan", koi credit nahi
  katta; author ka likha hint 1 free chalta rehta.
- Owns: naya `packages/api/src/content-view.ts`, `practice.ts` (code union :66–85, `problems()` :384, `problem()` :437),
  `prep.ts` (:276, :284, :301, :345), `practice-routes.ts` (`textLang` zod :367; editorial `max(50_000)` :202, :211 →
  `200_000`), `prep-routes.ts` (:347, :366), `sahayak.ts` (`TUTOR_COMING_SOON`, `#open` :216, `history().nextHint.soon`),
  `server.ts` (`coming_soon` → 403 :517–533; `/health` :1387 me `{ok, sha}`), `prep-plus-routes.ts` (`ai` field :52–59,
  :199), `assemble.ts` (`tutorSoon`), `main.ts` (`SAHAYAK=on` opt-in), `testing/harness.ts` (:567 `soon: false`),
  `packages/e2e/src/server.ts` (:62–64), `content-language.test.ts`, `prep-plus.test.ts`,
  `packages/store/src/practice-store.ts` + `prep-store.ts` (sirf reads: quiz children ke overlays by id),
  `packages/web/src/practice/client.ts` (0C ke baad).
- Tests: NU slice 5 ka route matrix (bina param byte-for-byte; fallback `served = 'en'`; har lock dono bhasha me; quiz
  position se grade; learner RLS). AI: overview `ai:"soon"`; hint 2, review, doubt, follow-ups, notes har ek 403, fake model 0
  call, credits wahi; hint 1 (authored) milta; `DEFAULT_PREP_SETTINGS.plusEnabled === false` pin. `/health` me `sha`.
- Staging: `curl .../lessons/<slug>?textLang=hi-Latn`, editorial lock dono bhasha me, `/api/practice/demo/plus` → `ai:"soon"`.
- Done: upar ke curl sahi; bina `textLang` ke har response pehle jaisa.

**1C · Web: UI sirf English + AI "Coming soon in paid plan"** (E1 + AI-soon web) · M (code chhota, tests chaude)
- Learner ko: poora Learn chrome English; har Sahayak jagah par "Soon" tag; pane me card "Coming soon in paid plan" aur
  "Every course, lesson, problem and editorial is free now"; credits bar aur buy link gayab; hint 2+ "Coming soon in paid
  plan", hint 1 (author ka) "Open hint 1 · free".
- Owns: poora `packages/web/src/learn/*` jo is wave me badle: `text.ts` (`useLearnLang` hamesha `"en"`; `HINGLISH_KEY`,
  `LEARN_LANGS` hatao; `Tri` aur `t()` rehte), `LearnApp.tsx` (menu ka Language group :657–676 hatao; tags :458, :573, :884),
  `LearnPlan.tsx` (Seg :678 hatao), `context.tsx`, `LearnSahayak.tsx` (:191–205 soon card, :175 buy link), `LearnWorkspace.tsx`
  (sirf hints :671–752, pane toggle :430, "Fail kyun" :1333/:1399, `getCredits` :746–749), `LearnLesson.tsx` (sirf tag :318),
  `LearnAptitude.tsx` (:667), `Aaj.tsx` (:242), `LearnAccount.tsx` (:58 "Free: every lesson, problem and editorial"),
  `data.tsx` (`useAiSoon`), `fake-api.tsx` (`ai:"on"` + `"soon"` variant), `learn.css`, `learn-sahayak.css`, har
  `learn/*.test.tsx` ki string flip (17 files), `packages/e2e/tests/learn-*.spec.ts` (9 specs; `learn-shell.spec.ts:79`) + naya
  `learn-ai-soon.spec.ts`, `packages/e2e/visual/learn.visual.ts` + Learn baselines (92, `visual-update.yml` se).
- Tests: upar ki list + nayi soon cases (signed in/out card, buy link 0, hint 2 koi POST nahi, Ctrl J card kholta).
- Staging: 1440/390/320 par chrome me 0 Hinglish shabd (§9 T2); har Sahayak button card kholta, 0 AI request.
- Done: §9 T2 ke "UI English" aur "AI surfaces" checks pass.

**1D · Brand Markdown: rich blocks** (P14 ka baaki, 142s ke baad) · L
- Learner ko: §3 ke saare blocks: callouts, STEPS cards, CodeTabs (tab bar, line numbers, chhota highlighter), lesson par
  `##` = h2, Figure ka dhaancha.
- Owns: `packages/brand/src/markdown.tsx`, `base.css`, `tokens.css` (`--figure-mat`), naye `brand/src/highlight.ts`,
  `figure.tsx`, `figure.css`, `packages/api/src/content-markdown.ts` + `content-markdown.test.ts` (renderer ki copy, test
  dono ko milata), `packages/web/src/components/Markdown.test.tsx`.
- Kaam: `headingBase` prop; `embeds.visual` / `embeds.media` callbacks (inke bina marker ki alt dikhe); adjacent fenced
  blocks → CodeTabs; highlighter keyword/string/comment/number (CodeMirror nahi: `CodeEditor-*` 240 KB). Markdown abhi
  `data-*.js` (16.6/17 KB) me: apna chunk banao, ya budget jaan-bujh kar 18.
- Tests: har block, unknown `[!X]`, galat nesting, 320 px par CodeTabs scroll, axe, a11y (tabs `role="tablist"`).
- Done: `npm run budget` hara; `content-markdown.test.ts` renderer se mel khata.

**1E · Visual model + dry-run player** (P04-core "C1" + P15 "D1") · L
- Learner ko (3C ke baad): mock jaisa player (`mock-v3/app/src/ui/dryrun.tsx`, 628 lines) hamare tokens me.
- Owns: naye `packages/core/src/visual.ts`, `visual-layout.ts` (+ tests), `packages/core/src/browser.ts` (export);
  naye `packages/brand/src/dryrun.tsx`, `dryrun.css`, `dryrun-fixtures.ts`, `packages/console/src/components/dryrun.test.tsx`.
- Kaam: types, allow-list guard, shabd jaanne wala `describeFrame`, 320 px layout; `buildAuthored` 112 `frames@1` docs ke
  liye EN + HG. Layers: vars, output, array, map, stack, grid, queue (S0–S5 me inhi ka use: vars 1,666 · output 1,660 ·
  array 910 · map 71 · stack 32 · grid 31 · queue 24); tree (1 item) table view. Table view, Code·line, reduced-motion,
  keyboard/swipe (PLAN P15 :782).
- Done: fixtures par player 1440/390/320 dono theme me, axe 0 serious; 112 docs bina runner ke ban jaate.

**1F · Visual storage** (P12, migration `0081`) · M
- Owns: `packages/store/migrations/0081_content_visuals.sql`, naya `packages/store/src/visual-store.ts` (+ test),
  `packages/store/src/index.ts`, `migrate-0081` test.
- Kaam: PLAN P12 (:749); `replaceFor` caller ka executor leta (publish transaction me chale).
- Staging: Deploy API migration lagata. Done: 0 row, learner RLS test hara.

**1G · Writer kit v1: guide, pilot briefs, lambe editorial ke gates, SEO field** · L
- Owner ko: writers ko dene layak `docs/content/WRITER-GUIDE.md` + 10 pilot briefs (§6.3) + templates.
- Owns: `docs/content/**` (naye `WRITER-GUIDE.md`, `briefs/`, `templates/`; `CONTENT-FORMAT.md` me §3 ka format aur
  `seo`; `INSTRUCTIONS.md` :116–127; `prompts/dsa-problem.md` :83–85; `prompts/lesson.md`; `curriculum/FACTORY.md` :71;
  `curriculum/DSA-CP.md` :296; `curriculum/dsa-cp.json` **nahi**), `docs/learn/EDITORIAL-STYLE.md` (:117, :136, §6),
  `docs/content/schema/*.schema.json` (`seo`) + banne wala `packages/api/src/content/schemas.ts`,
  `packages/api/src/content-rules.ts` + `content-rules.test.ts`, naye `scripts/content-briefs.mjs`,
  `scripts/content-editorial-depth.mjs`.
- Kaam: §6.1 ka niyam gates me (L0 ka 800 cap sirf `form: "standard"` par, `content-rules.ts:155`); depth script (§6.2);
  `seo` optional field (`title` ≤ 60, `description` 120–155, `keywords` 4–8, sab English); brief generator
  `dsa-cp.json` (objectives, reading sections, target_words, quiz_mcq, visual_dry_run) + `content/launch` items se.
- Tests: L0 long editorial 8,000 se kam par error; standard L0 par pehle jaisa; `seo` schema; depth script ke fixtures
  (duplicate paragraph, filler phrases, examples ki ginti).
- Done: 10 pilot briefs + guide owner ko link; `node scripts/content-validate.mjs --no-run` saare S0–S5 par ab bhi PASS
  (purane `standard` items par koi naya error nahi).

**1H · Staging acceptance suite + infra** · M
- Owns: naye `packages/e2e/playwright.staging.config.ts`, `packages/e2e/staging/{sample,infra,catalogue,render,signed-in,judge,
  negative}.staging.ts`, `scripts/staging-sweep.mjs`, `.github/workflows/staging-acceptance.yml`,
  `docs/learn/launch/STAGING-ACCEPTANCE.md`; `docs/STAGING.md` (§3), `scripts/setup-server.sh` (`GIT_SHA` env; Caddy
  `trusted_proxies` agar XFF probe fail), `.github/workflows/deploy-api.yml`, `deploy-web.yml` (staging par noindex, build
  sha), `packages/api/src/vercel-output.ts` + `vercel-output.test.ts` (`X-Robots-Tag: noindex` sirf staging),
  `packages/web/vite.config.ts` (build meta tag).
- Kaam: §9 ke T0–T4. `playwright-core` + `executablePath:/usr/bin/google-chrome` (yahan chala: `/practice/demo` 3.1 s, 0
  console error). XFF probe: 11 × galat signin `xff-probe-<ts>@example.invalid`, har baar alag `X-Forwarded-For`; 11va 429
  hona chahiye. Fail ho to Caddy `trusted_proxies` Vercel tak, aur `main.ts` ka hop count 1B ko (wave 1 me 1B ka file).
- Done: suite staging par chal kar report artifact deta; `/api/health` me `sha` = `main` HEAD.

### Wave 2 (wave 1 `claude/learn-v2` me + staging par jaanch ke baad; 8 lanes)

**2A · Import ka text-only raasta, SEO store, bhasha-war time limit (server)** · L
- Owner ko: writers ke naye editorial minutes me staging par (abhi 1,672 items ka version badhana = produce gates dobara,
  ~10 min / 100 items, 350-min cap ke kaaran 3 runs, ~5.5 h).
- Owns: `packages/api/src/content-uploads.ts` (gates reuse jab references, generators aur tests ka hash na badle),
  `content-import.ts` (:20–23 version rule wahi), `content-publish.ts` (:189 `Math.max` → har bhasha ka `timeMsByLanguage`;
  `seo` publish), `content-reproject.ts` (`question.limits` bhi likhe), `packages/store/src/content-store.ts`, naya
  `packages/store/migrations/0090_content_seo.sql` (`seo jsonb` problems + lessons, size CHECK), `packages/core/src/domain.ts`,
  `validate.ts`, inke tests.
- Pehla commit (seam): migration 0090 + store method, taaki 2C padh sake.
- Tests: sirf editorial badla → runner ka 0 call, version +1 live; reference badla → poore gates; `timeMsByLanguage` 5
  bhasha (S0–S5 ke saare 1,672 me 5 alag maan).
- Done: 10 items ke text-only v+1 ka import < 5 min.

**2B · Trace harness: 1,672 DSA dry runs ke frames** (P04, PLAN :538) · L
- Learner ko (3A + 3C ke baad): har editorial ka "Watch it run" asli player.
- Owns: naye `docs/content/tools/viz_harness.py`, `packages/api/src/content-visuals.ts`, `content-visuals-cli.ts`,
  `content-visuals.test.ts`, banne wala `packages/api/src/content/viz-harness.ts`, `scripts/content-schemas.mjs`,
  `.github/workflows/content-import.yml` (`visuals` input; wave 1 me 1A ka tha).
- Kaam: Python reference ko sample input par chala kar frames (input: 1,584 test samples se, 88 stdin se); nonce, guard,
  layout, code-line sync (strip ke baad line numbers wahi, T:304); CLI resumable, dry run pehle (jaise `content-tests-move`).
- Staging: VM runner par CLI, pehle 10, phir sab (andaaz 15–45 min, 2 slots). 0081 me 1,672 + 112 + 14 = 1,798 docs.
- Done: 1,672/1,672 docs guard se paas; har doc ka frame count `{min, max}` ke andar.

**2C · Learner API: visuals, SEO, lesson code run** (P22 + naya route) · L
- Owns: `content-view.ts`, `practice.ts`, `prep.ts`, `practice-routes.ts`, `prep-routes.ts`, `practice-store.ts`,
  `prep-store.ts`, `client.ts`, unke tests.
- Kaam: P22 doc routes editorial aur lesson locks ke peeche; `seo` aur `textLanguages` responses me; naya
  `POST /practice/:site/lessons/:lesson/run` (learner, `{language, source, input}`, 2 s / 256 MB, problem run wali hi rate
  limit, kuch record nahi).
- Tests: lock matrix visuals par; run route: bina sign-in 401, limit, hidden kuch nahi.
- Done: staging par ek lesson ka code curl se chalta; editorial lock visuals par bhi.

**2D · Web: padhne ki bhasha ka switch** (H5 + H6 = "H56"; P24) · M
- Learner ko: har content screen par "Reading language: English | Hinglish" (phone par `EN | HG`); reload par yaad; nayi
  onboarding ek baar poochhti; default English.
- Owns: naye `packages/web/src/learn/text-lang.ts` (`useTextLang`, key `parikshaa.learn.text`, try/catch), `TextLang.tsx`
  (`TextLangSwitch`, `OneLangNote` "This is in English only for now."; mock `ui/content.tsx:14-90`, CSS
  `styles/launch.css:14-113,416`, kit `Seg` `brand/kit.tsx:483`), `text-lang.css`; `data.tsx` (:244–256 query key me
  `textLang`, `keepPreviousData`), `fake-api.tsx`, `LearnSql.tsx`, `LearnAptitude.tsx` (`.qcard` head), `LearnSheet.tsx`,
  `LearnProblems.tsx`, `LearnCourse.tsx`, `LearnPlan.tsx` (onboarding Seg :678 ki jagah), unke tests, naya
  `packages/e2e/tests/learn-bilingual.spec.ts`.
- Pehla commit (seam, ~2 h): hook + component; coordinator turant `claude/learn-v2` me laata, 2E/2F us par rebase.
- `lang` sirf content wrapper par: `en`, Hinglish ke liye `en-IN`.
- Done: bilingual e2e 390/320 par; reload choice rakhta; budget hara (TextLang apna chunk).

**2E · Web: lesson reader mock jaisa** (G1; P25a ka screen hissa baad me) · L
- Learner ko (`lesson-1440-dark`, `lesson-390-dark`, `lesson-320-dark`): paper card + laal margin rule, upar reading
  progress bar, lead paragraph, §3 ke callouts aur STEPS cards, rail me "Interview angle" aur "N problems use this idea",
  bookmark, "Quick check" mock jaisa (radio cards, 1/3), eyebrow me reading-language switch, "Ask Sahayak" par Soon (1C).
  Mock ke margin pen notes **nahi** (unke peeche content nahi; F-21).
- Owns: `packages/web/src/learn/LearnLesson.tsx`, `learn-lesson.css`, `LearnLesson.test.tsx`,
  `packages/e2e/tests/learn-study.spec.ts`, lesson baselines.
- Depends: 1A (callouts body me), 1D (renderer), 2D seam. Budget: `LearnLesson-*.js` 6.3/7 KB.
- Done: §9 ki mock parity checklist "lesson" par Claude ki haan.

**2F · Web: poore page ka editorial + workspace** (G2) · L
- Learner ko (`editorial-1440-dark`, `editorial-stack-1440-light-hg`, `editorial-table-390-dark`): `problems/<slug>/editorial`
  par poora article, numbered steps (Problem / Understand / Coming Up / Writing / Testing), "On this page" TOC, rail cards
  ("Practise the pattern", "Remember", lesson link), CodeTabs, eyebrow me switch; problem pane me chhota roop + "Read the
  editorial" link; statement pane head me compact switch. 8–10k shabd ke editorial ke liye zaroori.
- Owns: naye `packages/web/src/learn/LearnEditorial.tsx`, `learn-editorial.css`, `LearnEditorial.test.tsx`;
  `LearnWorkspace.tsx`, `learn-workspace.css`, `LearnWorkspace.test.tsx`, `screens.ts`, `LearnApp.tsx` (lazy route:
  `LearnApp-*.js` 11.0/11 KB, jagah nahi), `packages/e2e/tests/learn-workspace.spec.ts`, editorial baselines.
- Depends: 1D, 2D seam. Editorial lock wahi (`practice.ts:446`).
- Done: mock parity "editorial" + "problem"; 10k shabd ke fixture par TOC aur scroll 320 px par theek.

**2G · Writer kit v2: intake, lesson converter, S0–S5 ke saare briefs** · L
- Owner ko: 120 chapter briefs (120 lessons + 1,672 problems ki rows), aur writers ka saaman lene ka pakka raasta.
- Owns: `docs/content/**` (briefs `S0`–`S5`), naye `scripts/content-intake.mjs` (writer ka folder → repo format: md copy,
  `seo` item.json me, `version` +1, `editorial_length {form:"long", target_words}`, gates), `scripts/content-from-docs.mjs`
  (lesson Markdown `## [kind] Heading` + `quiz.md` + steps table → lesson item JSON aur `frames@1`), naya
  `packages/api/src/content-intake.test.ts`. Schema JSON **nahi** chhoota (wave 2 me 2B `content-schemas.mjs` ka).
- Depends: 1G, pilot ki seekh (§6.3).
- Done: pilot ke 10 items intake se gates PASS; 120 briefs `content-briefs.mjs --check` se data se mel khate.

**2H · Pictures, hissa 1** (P05 → P11 → P13) · L · staging deploy O28 par ruka
- Owner ko: writers ki PNG/JPEG/WebP pictures lene ki taiyaari (S0–S5 ke abhi ke content me 0 pictures).
- Owns: `packages/api/src/content-media-refs.ts` (`MCQ_IMAGES_PASS` :29), naya `content-media-inspect.ts` (+ test),
  naya `packages/store/migrations/0082_learn_media.sql`, naya `packages/store/src/media-store.ts`,
  `packages/store/src/index.ts` (export; wave 1 me 1F ka tha), naya `packages/api/src/content-media-encode.ts` (child
  process); `sharp` dependency (saajhi `package.json`, coordinator).
- Niyam: F3-media (SVG, animation, polyglot mana; ≤ 2 MB; O12).
- Done: tests hare; `learn-media` bucket ka deploy O28 ke baad (owner).

### Wave 3 (wave 2 ke baad; 5 lanes)

**3A · Publish: visuals aur pictures** (P20a ka baaki, P18, P20b) · L. Owns: `content-publish.ts`, `content-uploads.ts`,
`content-reproject.ts`, `content-store.ts`. `[[visual:id]]` rakho jab doc bana ho; publish/reproject me 0081 rows (2B/1E se);
picture intake worker phase me; pictures publish. Staging: reproject → 1,798 visual rows. Done: learner API me har
editorial ka visual doc.

**3B · Pictures serving API** (P23) · M. Owns: `practice-routes.ts`, `prep-routes.ts`, `content-view.ts` (`withMarkerAlt`
jab tak `embeds=1` na ho), naya `packages/api/src/media-routes.ts`. Signed URLs, locks. Done: lock matrix pictures par.

**3C · Web: player, pictures, time limit Learn me** (P25a, P25b, P35u) · L. Owns: naya
`packages/web/src/learn/visuals.tsx` (`RichText`, `LazyVisual`, lazy `dryrun-*` chunk), `data.tsx` (`useVisual`),
`LearnLesson.tsx`, `LearnEditorial.tsx`, `LearnWorkspace.tsx` (Code pane me chuni bhasha ka TL), aur 3D ke `CodeRun` ka
wiring. Done: 1,672 editorials + 112 lessons me player; picture `srcset` 800/1600; mock `editorial-player-320-dark` jaisa.

**3D · Web: lesson me code runner tab** · M. Owns: naye `packages/web/src/learn/CodeRun.tsx`, `code-run.css`,
`packages/brand/src/markdown.tsx` (`codeAction` render prop), `Markdown.test.tsx`. Har CodeTabs par "Run": side tab me
code (lazy `CodeEditor`), input box, output; sign-in maangta. Wiring 3C karta (LearnLesson.tsx ek hi lane ki).
Done: S1 ke ek lesson ka C++ aur Java code staging par chalta.

**3E · S6–S12 ke briefs** (164 chapters) · M · sirf docs. Owns: `docs/content/briefs/S6`–`S12`. 2G ka generator, pilot ki
seekh ke saath. Owner ke "S6–S12 ka go" ke saath writers ko.

### Wave 4: jaanch, owner ka test, feedback

§9 ki poori jaanch → owner ko ek line + `STAGING-ACCEPTANCE.md` ka "Owner test path" → owner ki har list ek PR (feedback
round), wahi wave ke niyam. Content ki dhaara (§6) saath me chalti.

## 5. Waves ek nazar me

| Wave | Lanes (parallel) | Shuru kab | `main` + staging ke kadam | Andaaz |
|---|---|---|---|---|
| 0 | 0A (bana), 0B, 0C, 0D | abhi | #135 (142s + 0D) merge → import S0–S5 (SKIP + reproject) → tables browser me | <1 din |
| 1 | 1A, 1B, 1C, 1D, 1E, 1F, 1G, 1H | 142s `claude/learn-v2` me | ek PR → Deploy API (0081) + pages → import S0–S5 reproject (dry, phir write) → §9 T0–T4 | 1.5–2 din |
| 2 | 2A, 2B, 2C, 2D, 2E, 2F, 2G, 2H | wave 1 staging par hari | ek PR → deploy (0090) → 2B CLI VM par → import S0–S5 → T0–T2 + mock parity | ~2 din |
| 3 | 3A, 3B, 3C, 3D, 3E | wave 2 staging par hari | ek PR → deploy → reproject (visual rows) → poori jaanch §9 | ~2 din |
| 4 | feedback rounds | §9 hari | har round ek PR | owner par |

File takraav ki jaanch (har wave me ek file ek lane): `content-publish.ts` / `content-uploads.ts` / `content-reproject.ts`
→ wave 1: 1A, wave 2: 2A, wave 3: 3A. `practice.ts` / `prep.ts` / `*-routes.ts` / `content-view.ts` → 1B, 2C, 3B.
`packages/web/src/learn/*` → wave 1: sirf 1C; wave 2: 2D (data, chhote screens), 2E (`LearnLesson`), 2F
(`LearnWorkspace`, `LearnApp`, `screens`, naya `LearnEditorial`); wave 3: 3C (+ 3D sirf naye files). `brand/markdown.tsx` →
0A, 0D, 1D, 3D. `content-store.ts` → 1A, 2A, 3A. `store/src/index.ts` → 1F, 2H. `practice-store.ts` / `prep-store.ts` → 1B, 2C.
`content-import.yml` → 1A, 2B. `docs/content/**` → 1G, 2G, 3E (3E sirf `briefs/S6`–`S12`). `client.ts` → 0C (types),
1B, 2C. `docs/STAGING.md` → 1H (1A ke reproject notes 1H ya coordinator ko); `CONTENT-FORMAT.md` → 1G (1A/1D ke format
notes 1G ko).

Migration number (8 Dec, seam): proctored contest `0091`–`0095` rakhta hai; wave 3 lanes ko chahiye to `0096` se aage.

## 6. Editorials: lambai, brief, pilot, bulk

### 6.1 Niyam (owner: "8–10k shabd ya usse bhi zyada ... sab ek jaise", LH:478)

- **Sab ek jaise:** har DSA editorial, har level (L0 bhi), **dono bhasha**, ES ke 4 kadam, `form: "long"`.
  Owner ke shabd chhote problems ki chhoot nahi dete, isliye koi chhoot nahi.
- **target_words:** L0 9,500 · L1 9,500 · L2 10,000 · L3 11,000. Gate (code blocks ginti se bahar) 85% se kam par
  error: pakki fars 8,075 / 8,075 / 8,500 / 9,350. Schema 12,000 tak maanta.
- **Lambai gehrai se, bharti se nahi** (INSTRUCTIONS:116–127): ≥ 3 Notes, ≥ 3 "Why this example?", ≥ 4 poore hal kiye
  examples, ≥ 2 galat raaste unke galat output ke saath, brute → better → optimal, proof sketch, ≥ 2 hal kiye variants.
- **~9,500 shabd ka bantwara:** Problem 400 · Understand 1,800 (input/output Q&A, signature, C++ aur Java me input padhna)
  · Coming Up 4,300 · Writing 900 (C++ aur Java reference line-by-line) · Testing 2,100 (dry run, variants, aam galtiyan
  aur unka verdict, interview follow-ups, related).
- **L0** `### Direct approach` rakhta; extra shabd zyada galat raaston, dono bhasha ke code walk aur variants se.
- **Padhne me aasaan:** 2F ka "On this page" TOC (mock `editorial.tsx:257`), kadam ek-ek khulein, revision card chhota
  roop. Pehli S0/S1 problems par 8k beginner ke liye bhaari ho sakta: ye TOC se sambhalte hain, niyam se nahi.
- **Har editorial me 1 example visual** (ES §4: abhi 0): ek frame ka `frames@1`, player ke `still` mode me. Naya picture
  pipeline nahi chahiye.
- **Abhi ke 3k editorials staging par rehte** jab tak naya roop na aaye. Gate sirf `form: "long"` par 8k maangta;
  production se pehle P43 ka launch rule "long zaroori" chalu karta.
- **Lessons** (owner ka 8–10k editorials ke liye hai): `max(dsa-cp.json reading.target_words, 2,500)` = S0–S5 me har lesson
  2,500 (abhi EN median 2,658), fars 1,200 wahi; har lesson me ≥ 1 picture ya visual, `visual_dry_run` wale chapter me
  steps slider, cheat sheet, interview angle, `quiz_mcq` jitne Quick check sawaal. Har code block poora program (3D ka Run).

### 6.2 Gates ke badlav (1G, 1B, 2A)

1. `content-rules.ts:155`: `Math.min(target, L0_EDITORIAL_WORDS=800)` sirf `form === "standard"` par (abhi har L0 long ko
   680 par rok deta). Test ke saath. (1G)
2. `practice-routes.ts:202, :211`: console ka editorial `max(50_000)` → `200_000` (10k shabd ≈ 51k chars + 5 references
   wale code-tabs ≈ 60–70k; aaj ek item ~52.8k). Phir `npm run openapi`. (1B)
3. Naya `scripts/content-editorial-depth.mjs` (intake par, API gate nahi, taaki console upload heuristic par na ruke):
   duplicate paragraph error; 8 shabd ke dohraaye phrases ek seema se upar; har section apne hisse ka kam se kam;
   ≥ 4 examples, ≥ 2 "But this gives the wrong answer!", proof heading, ≥ 2 variants, `related` slugs maujood. (1G)
4. Worked-example check: example ka input/output fenced `text` blocks me; intake `solutions/reference.py` ko `timeout 5`
   me chala kar output milata. (2G)
5. Language rules L1–L15 wahi (lambai 75–160%: Hinglish ~1.03× English). Hinglish bhi 8k se upar hoga.
6. `seo` field: optional ab, P43 me zaroori. (1G, 2A)
7. Docs: ES :117, :136, §6; INSTRUCTIONS :117–123; `prompts/dsa-problem.md` :83; FACTORY :71; DSA-CP :296. (1G)

### 6.3 Brief aur pilot

- **Brief ka roop** (faisla 10): writers ke liye saral English me (wo bahar ke hain; Hinglish ka niyam usme likha).
  `WRITER-GUIDE.md` ek baar: 4 kadam, §3 ke blocks, "world best yet simple" ke niyam (chhote vaakya, ek vaakya me ek
  baat, roz ke shabd, koi niji kissa nahi, bahar ke problem links nahi), pictures (PNG/JPEG/WebP, ≤ 2 MB, ≥ 1600 px
  chaudai, alt EN + HG, **SVG nahi**: data wali drawing `visual` me), code (C++ + Java jodi, chalne wala poora program),
  SEO, dono bhasha, deliver ka folder.
- **Har chapter ka brief** (`docs/content/briefs/S<n>/<chapter>.md`): objectives, sections aur shabd, kaunsi pictures
  (kya dikhe, alt), kaunse slides (har step ka caption + state, saade table me), kaunsa code, quiz; phir har problem ki
  ek row: slug (kabhi nahi badalta), title, level, target_words, SEO ka draft (writer pakka kare), example visual ka idea,
  related.
- **Pilot pehle: 10 editorials**, har stage + level se, apne group ke median ke sabse paas:

| Stage | Level | chapter/problem | EN → HG shabd abhi |
|---|---|---|---|
| S0 | L0 | hello-world-in-studio/token-number-call | 1,331 → 1,275 |
| S1 | L0 | variables-and-data-types/mobile-number-long | 1,437 → 1,457 |
| S2 | L1 | frequency-arrays/kth-smallest-by-counting | 2,836 → 2,974 |
| S3 | L1 | ladder-800/snack-box-packing | 3,016 → 3,143 |
| S3 | L2 | local-setup-and-debugger/first-broken-entry | 4,221 → 4,387 |
| S4 | L1 | counting-sort-and-sort-thinking/equal-weight-cart-pairs | 3,129 → 3,259 |
| S4 | L2 | array-in-place-tricks/first-missing-positive-shelf | 4,214 → 4,376 |
| S5 | L2 | dohraao-lists-and-stacks/ring-road-chai-best-stretch | 4,205 → 4,295 |
| S4 | L3 | sliding-window-variable/every-letter-at-least-k | 5,854 → 6,165 |
| S5 | L3 | intervals/museum-solo-guard-duty | 6,025 → 6,088 |

  Saath me 2 pilot lessons (S1 `dohraao-decisions` 865 shabd, S2 `dohraao-arrays` 1,017: dono 1,200 se kam).
  Kram: 1G ke briefs → owner writers ko → writers ka folder → 2G intake (G1–G6 neeche) → 2A ke raaste import → 2E/2F ke
  pages par Claude dekhe → naap (asli shabd, depth pass rate, writer ka samay, render) → brief v2 → bulk.
- **Har aaye item ke gates:** G1 `content-validate --no-run` PASS dono bhasha; G2 `version` +1 aur `editorial_length` §6.1;
  G3 diff guard (sirf `editorial*.md`, `item.json` ke `version`/`editorial_length`/`seo`, lesson ke sections/media; references,
  tests, visual `steps` badle to poora validator, ek baar me ek); G4 depth; G5 examples ka output; G6
  `node scripts/content-launch-dupes.mjs`; G7 Claude 1-in-10 sample ES §6 se; G8 import ke baad page Playwright se.

### 6.4 Naap aur kharch

- **Likhna kitna (S0–S5 editorials, gate ki ginti, code ke bina):** EN 620×9.5k + 599×9.5k + 412×10k + 41×11k =
  **16.15M** (abhi 4.28M, 3.8×); HG ~**16.6M** (abhi 4.42M). Kul **~32.8M shabd**. Code ke saath ~8% zyada.
  Lessons: 120 × 2,500 × 2 = ~0.6M. S6–S12 (1,945 problems) iske upar.
- **Writers ka samay (owner ka faisla, sirf andaaz):** agar ek writer roz 3,000 verified shabd de, to ~11,000 writer-din:
  50 writers par ~220 kaam ke din. Is ginti se lagta hai ki S0–S5 ka naya roop mahinon ka kaam hai; isliye platform ka
  finish content ka intezaar nahi karta, aur pilot ke baad owner tay kare kitne writers.
- **Claude ka kharch (subscription usage, paisa nahi):** briefs ~120 + 164 chapter (data se bante, Claude har ek ka
  "angle" ~300–500 shabd likhta: ~0.1M shabd); intake + gates 1,672 items par; ~5–10M input tokens. Code lanes: 21
  workflows, har ek build + 3 review + fix.
- **Import ka samay:** 2A ke baad text-only v+1: 100 items ~2–5 min (andaaz). 2A ke bina: ~10 min / 100 items (S4 475 items
  ~80 min, run 47006372451; S5 329 ~45 min, run 47017424645), 1,672 = ~4.5–5.5 h, 350-min cap ke kaaran 3 runs.

## 7. Claude ke faisle (owner ne faisle Claude ko diye, LH:474; T "Faisle" me jaayenge)

1. Plan LH:482–484 (faisle 9, 10) par: content owner ke writers; Claude briefs + platform; editorial dobara likhne wali lanes hati; Plan B §10 me.
2. Nayi tracker rows: 142t free + AI soon (1B, 1C), 142u English UI (1C), 142v rich render (1D, 1E, 2E, 2F, 3C, 3D), 142w writer kit + briefs + gates + SEO (1G, 2G, 3E, 2A), 142x staging acceptance + infra (1H); baaki 142q (1A, 1B, 2D), 142r (1A), 142d/142e/142f (1F, 2B, 2H, 3A, 3B).
3. Editorial: har level `form: "long"`, target L0/L1 9,500 · L2 10,000 · L3 11,000, 85% par error (fars ≥ 8,075), dono bhasha.
4. Chhote problems ki koi chhoot nahi ("sab ek jaise"); padhna TOC, khulne wale kadam aur revision card se aasaan.
5. Abhi ke editorials staging par rehte; 8k sirf `long` par; "long zaroori" P43 me production se pehle.
6. L0 ka 800 cap sirf `standard` par; console editorial limit 200,000 chars.
7. Depth check intake script me (API gate nahi); duplicate paragraph hi error, baaki report.
8. Lesson: 2,500 shabd (S0–S5), fars 1,200; rich blocks ka niyam §6.1.
9. Rich format v1 §3 (GitHub alerts + `[!STEPS]` + code jodi = tabs + `[[img:]]` + `[[visual:]]`); unknown alert = saada quote.
10. Writer ka lesson format Markdown (`## [kind] Heading`), converter JSON banata; editorial seedha `editorial.md` / `.hg.md`.
11. Briefs saral English me; repo ke plan docs Hinglish me.
12. SEO: `seo {title ≤ 60, description 120–155, keywords 4–8}` English; slug kabhi nahi badalta; staging `noindex`; crawl hone layak prerender/sitemap production phase me.
13. H5 + H6 ek slice (H56); default padhne ki bhasha English; onboarding ek baar poochhti; key `parikshaa.learn.text`.
14. UI English: `t()`/`Tri` rehte, `text.ts` hamesha `"en"`; Hinglish/Hindi UI strings ka codemod saari waves ke baad.
15. Exam app ka 11-bhasha picker aur v1 PracticeApp nahi chhoote (wo Learn nahi).
16. Free launch: Plus band (config), test default ko pakka karta; paywall ka code hataya nahi.
17. AI: code constant `TUTOR_COMING_SOON = true` (env nahi), taaki staging aur production alag na hon; `SAHAYAK=on` sirf paid plan ke liye.
18. Author ka likha hint 1 free rehta; baaki AI 403 `coming_soon`, credit nahi katta; credits bar aur buy link chhupe.
19. Hire aur candidate AI (`ai-interview.ts`, viva) nahi chhoote: Hire ruka hai.
20. "Pictures poori" S0–S5 ke abhi ke content ke liye = data se bani drawing (1,672 traces, 112 frames docs, 14 tables); bitmap pipeline writers ki pictures ke liye; SVG mana (O12).
21. Mock ke margin pen notes nahi (content nahi); baaki lesson mock poora.
22. Editorial ka apna page; problem pane me chhota roop + link.
23. Highlighter apna chhota (CodeMirror nahi); Markdown ko apna chunk agar `data-*.js` 17 KB paar.
24. Player ki layers vars, output, array, map, stack, grid, queue; tree table view me.
25. Lesson code run ka naya route, 2 s / 256 MB, sign-in zaroori, problem run wali rate limit.
26. Import ka text-only raasta (gates reuse jab code aur tests ka hash wahi).
27. Har editorial me 1 example visual (`frames@1`, `still`).
28. 14 table visuals asli table (bug fix, 1A).
29. Staging ka source sirf `main`; branch deploy nahi.
30. Ek wave = ek PR (jude lanes saath); merge coordinator, CI hari par (faisla 9).
31. `/api/health` me `sha`, web me build meta; staging par `X-Robots-Tag: noindex`.
32. Dependabot ke safe bumps ek commit me; #88, #94, #95 alag.
33. Owner ki staging console edit chalegi; reproject use "edited" maan kar chhodta; Claude har round me use repo me utaarta.
34. Acceptance har run me naya learner `acceptance-<date>-<n>@example.invalid`; judge submits raat (IST), ≤ 0.2/s.
35. O28 S0–S5 ka platform finish nahi rokta; sirf `learn-media` deploy.

## 8. Owner ke paas (keys, paisa, legal, merge)

1. **O28:** Mumbai aur paused Singapore ki purani Supabase secret keys band hain, ye pakka karo. Isse `learn-media` (2H,
   3A, 3B) staging par jaata hai. S0–S5 ka baaki kaam nahi rukta.
2. **Writers:** kitne log, budget aur samay (§6.4: S0–S5 editorials ~32.8M shabd). Pilot ke 10 + 2 pehle; unke baad tay karo.
3. **Faisla 10 ki pushti:** writers likhenge (default). Agar Claude likhe to "Plan B chalao" bolo (§10).
4. **Merge:** faisla 9 se coordinator karta. Sirf tab owner, jab Claude Code ka permission system merge roke.
5. **O33 TOTP:** sirf jab aapki team console se upload/publish kare (Claude ke import raaste ko nahi chahiye).
6. **Public launch (abhi nahi):** O26/O27 production, O30 lawyer, O31/O32 SMTP + alerts, O29 Razorpay (launch free hai),
   `ANTHROPIC_API_KEY` (AI "coming soon" hai, abhi nahi chahiye). GL §2 ki baaki list waise hi.

## 9. Claude ki staging jaanch (owner ke test se pehle)

Har wave ke deploy ke baad T0–T2; wave 1 ke baad aur aakhir me T0–T4 poora. Suite 1H ki (`staging-acceptance.yml`:
dispatch + deploys ke baad `workflow_run`; report Actions artifact, 14 din). Screenshots repo me nahi.

| Tier | Kya | Kitna | Pass |
|---|---|---|---|
| T0 infra | health; VM seedha 403; security headers; `sha` = `main` HEAD; `noindex`; XFF probe (11va 429) | har run | 100% |
| T1 API, sab items | 1,990 items 200; 24 modules; 841 quiz; lesson body + editorial **dono bhasha** (1A + 1B ke baad); editorial shabd har bhasha (≥ 8,000 sirf `long` par; baaki distribution report); 0 `viz:`; har media ref 200 (2H/3B ke baad); 1,798 visual docs (3A ke baad); S6–S12 "Jald aa raha" | 1,990 | 100% |
| T2 browser | seed se chune: har stage 5 lessons + 5 problems (editorial page) + 1 hands-on = 66 pages × 1440 dark, 390 dark, 320, + hg/light: ~200 shots | 66 pages | neeche |
| T3 signed in | naya learner: signup, Aaj, lesson done, reload par progress, padhne ki bhasha reload par yaad, sign out/in. Judge: 6 problems (har stage 1) × AC C++/Java/Python + WA, TLE, CE; 14 custom checkers × 2 (S4 LOG:650–657); 3 anti-hash × 2 (S4 LOG:666–670, pehle `__VERSION__` = g++ 13.3); 1 stored-tests AC (`canteen-queue-rotation`); lesson code Run (3D ke baad) | ~65 submits | 100% sahi verdict |
| T4 negative | hidden tests verdict me nahi; S6–S12 aur locked items nahi khulte; editorial lock dono bhasha + visuals; forged XFF rokta; AI endpoints 403 `coming_soon` | har run | 100% |

**T2 har page par:** 200; 0 console/page error; 0 4xx/5xx; 0 raw `|…|` line, har table `<table>`; har `<img>`
`naturalWidth > 0`; jahan frames hain wahan player; axe 0 serious/critical; 320 par horizontal overflow nahi; load < 4 s;
**UI chrome English** (`data-content` ke bahar Hinglish shabd-suchi ke 0 hit; 1C wrapper par `data-content` lagata);
**AI:** har Sahayak/AI jagah "Coming soon in paid plan", AI endpoints ko 0 call.

**Mock parity:** pixel diff bekaar (content alag). Har screen ki checklist (§4 ki 2E/2F/3C list) + side-by-side contact
sheet `docs/learn/mock-v3/screens/launch` ke 59 shots se (`lesson-{1440,390,320}-dark`, `lesson-hg-1440-light-hg`,
`editorial-1440-dark`, `editorial-player-320-dark`, `editorial-table-390-dark`, `problem-{1440,390,320}-dark`). Pass = har
screen par Claude ki likhi haan.

**"S0–S5 platform finish" tab maana jaayega jab:** T0–T4 hare; 1,792 items + children dono bhasha me; 0 raw pipe; 14 tables
asli; 1,672 editorials + 112 lessons me player; UI English; AI "coming soon" + 0 call; mock parity par haan; GL A5–A7
aur C3 (custom checkers, anti-hash) ho chuke.

**Record:** har run `STAGING-ACCEPTANCE.md` me ek row (date, web + API sha, tier-war pass/fail aur ginti, Actions run ka
link). Fail = nayi 142* row ya "Ruka hua kaam". Uske baad owner ko ek line + "Owner test path" (~20 min: course kholo →
lesson padho, Hinglish switch → problem, submit → editorial page, player → Sahayak "coming soon" → phone par wahi).

**Kab:** imports aur T3 learners ke runner (2 slots) par, isliye raat IST me, jab owner test na kar raha ho.

## 10. Plan B: agar owner kahe Claude editorials likhe

Taiyaar, par faisla 10 ke kaaran band. Lanes (branch `claude/learn-v2-editorials-e<n>`, log
`content/launch/S<n>/EDITORIALS-E<n>.md`): E1 S0+S1 (317 problems, ~3.0M EN shabd) · E2 S2 (313, ~3.0M) · E3 S3 (290, ~2.8M)
· E4a S4 "Array techniques" + "Hashing patterns" (202, ~2.0M) · E4b S4 sorting/binary search + bits/maths + contest skills I
(244, ~2.4M) · E5 S5 (306, ~3.0M). Ek problem = ek writer subagent (EN pehle, phir usi se HG), 1-in-10 critic, `--no-run`
gates (code nahi chalta, isliye 18–24 writers ek saath safe). Kharch (andaaz, tokenizer ke bina): ~40k output tokens / problem,
kul **~67M output + ~2B input** (zyada cache reads), ~1,850 agent runs, usage limit ke kaaran ~1–2 hafte. Pilot ke 10 items
pehle, asli naap ke baad andaaz dobara.

## 11. Sources

- LH:470–484 (owner ke 3 Dec faisle 1–10), LH:444–446 (run ka `conclusion`, auto mode ka merge rokna)
- T: rows 142–142s (:618–637), Faisle (:296–), Ruka hua kaam (:425–), FACTORY:127–129
- NU (H1–H6, "H2 built" notes), GL (§2 O-list, §3 A/B/C/D), PLAN (P04 :538, P05 :577, P11 :850, P12 :749, P13 :756,
  P14 :770, P15 :782, P18 :870, P20a :809, P20b :884, P22 :833, P23 :893, P24 :931, P25a :944, P25b :957, P35u :966)
- ES (:6, :15–25, :117, :136, §4, §6), `docs/content/INSTRUCTIONS.md:116–127`, `docs/content/prompts/dsa-problem.md:83–85`,
  `docs/content/curriculum/dsa-cp.json` (S0–S5: 120 chapters, reading targets kul 230,400 shabd), F3-media (SVG mana)
- Code: `content-rules.ts:91, :132–162`; `practice-routes.ts:202, :211, :367, :376`; `content-publish.ts:110, :130, :147,
  :154, :189, :293`; `content-uploads.ts:479, :1077, :1107`; `content-import.ts:20–23`; `sahayak.ts:216, :281`;
  `prep-plus.ts:118–120`; `prep-plus-store.ts:42`; `server.ts:1387`; `learn/text.ts:5–66`; `LearnApp.tsx:657–676`;
  `LearnPlan.tsx:678`; `LearnSahayak.tsx:175`; `LearnWorkspace.tsx:747`; `flag.ts:47–49`; `LearnLesson.tsx:300`;
  `brand/src/markdown.tsx:285`; `bundle-budget.json`
- `gh api` (3 Dec ~15:40 UTC): #135 draft, head `522f9aff`, `unstable`; `main` CI 47121784689 cancelled; import runs
  47006372451, 47017424645, 47125191719
- Staging GET (3 Dec ~15:40 UTC, signed out): `/api/practice/demo/plus`, `/tracks/dsa-cp`, `/store`, `/sign-in-options`;
  12 pages headless Chrome (0 `<img>`, 0 `<table>`, Sahayak 12/12, coming soon 0/12)
