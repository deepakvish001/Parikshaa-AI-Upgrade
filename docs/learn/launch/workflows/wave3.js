export const meta = {
  name: 'wave3-lanes',
  description: 'STAGING-FINISH wave 3 lanes (subset given in args): build in own worktree, 2 independent reviews, fix',
  phases: [
    { title: 'Build', detail: 'lane lead builds and commits in its worktree' },
    { title: 'Review', detail: '2 lenses per lane: correctness + contract, real-data sweep' },
    { title: 'Fix', detail: 'apply confirmed findings, new commit' },
  ],
}

const REPO = '/home/user/Parikshaa-AI-Upgrade'
const BASE = args.base
const PLAN = `${REPO}/docs/learn/launch/STAGING-FINISH.md`
const MAP = '/tmp/claude-0/s/619477682204/scratchpad/map/wave3.md'
const SESSION = 'https://claude.ai/code/session_01MiRzQ71GqDTYn97MmQnpJ1'

const DECISIONS = `Owner decisions in force (docs/LEARN-HANDOFF.md §5 "3 Dec", "6 Dec", "8 Dec" bullets; tracker Faisle): launch is free; AI parts show "Coming soon in paid plan"; Learn UI is English only, content English + Hinglish; the lesson and editorial render like the mock (docs/learn/mock-v3/app); content is no longer Claude's job (owner's team uploads through the admin panel), so anything the admin panel uploads must get the same visuals/pictures as the CLI import. Coordinator decisions (8 Dec): the 14 lesson tables stay GFM tables with NO content_visuals row; lesson visuals expected = 112 (dry-run frames@1), DSA = one trace doc per problem whose harness passes (~1,644; ~28 items fail on content, owner's side, they keep alt text). Migrations: proctored-contest work owns 0091-0095; a wave-3 lane that truly needs one uses 0096+ (check packages/store/migrations first). A separate proctored-contest project runs in parallel in NEW files (web/src/contest/*, api/src/contest*.ts, console Contest*.tsx, service.ts exam path): do not touch those.`

const COMMON = (lane) => `
Repo ${REPO}: npm workspaces monorepo (TypeScript; packages api, store, core, brand, web, console, runner, e2e...). Rules in CLAUDE.md apply (you already have it).
You are the lead of lane ${lane.key}. Read ${PLAN} §2 (how lanes work), §3 (rich format v1 contract), §5 (file ownership) and the "Wave 3" section of §4 (your lane "${lane.key}"), plus every doc/line it points to (NEXT-UI, PLAN D8/D9, tracker rows). THEN read the measured map ${MAP} fully: its section for your lane lists what is ALREADY built (do not rebuild it) and the precise remaining checklist, tests and staging steps; its Risks section lists traps you must avoid. The seam commit (base ${BASE}) already added: core content-markers.ts (marker regexes, splitMarkers, withMarkerAlt), core limitsFor used on both judge paths, limits in the candidate view + schemas, client ReadingOptions.embeds. Use them; do not re-implement.
${DECISIONS}
Work ONLY in your own git worktree ${lane.path} on branch ${lane.branch}. If it does not exist: \`cd ${REPO} && git worktree add -B ${lane.branch} ${lane.path} ${BASE} && cd ${lane.path} && npm ci\` (do not symlink node_modules). If it exists (resume), continue from its state.
Owns: ${lane.owns}
Shared files (bundle-budget.json, docs/openapi.json, root package.json + package-lock.json, packages/*/package.json scripts/exports, tsconfig include, .github/workflows/*, Dockerfile unless owned): only ADD to them if your work truly needs it, and list the change under sharedNeeds; never edit docs/PREP-TRACKER.md, docs/LEARN-HANDOFF.md or STAGING-FINISH.md (coordinator does). Never touch files owned by another wave-3 lane (3A: content-publish.ts, content-uploads.ts, content-reproject.ts, content-store.ts, content-visuals.ts, content-media-*.ts, media-store.ts, scripts/staging-sweep.mjs, packages/e2e/staging/*; 3B: practice-routes.ts, prep-routes.ts, content-view.ts, practice.ts, prep.ts, new media-routes.ts + media-url.ts; 3C: packages/web/src/learn/* except CodeRun.tsx/code-run.css, web public/sw.js + sw.test.ts, fake-api.tsx; 3D: web/src/learn/CodeRun.tsx, code-run.css, brand markdown.tsx, code-view.tsx, Markdown.test.tsx) — if you need something from another lane, write it under sharedNeeds/notes.
Machine: 4 CPUs shared with other lanes and workflows. While working run only the tests of files you touch (\`npx vitest run <file>\` from the package dir). Full checks only through the shared lock, before each commit:
  \`flock /tmp/parikshaa-check.lock npm run check\` (exit 0 required); web/brand/console changes also \`flock /tmp/parikshaa-check.lock sh -c 'npm run build:clients && npm run budget'\` (and \`npm run lint:css\` for CSS); API route/schema change also \`flock /tmp/parikshaa-check.lock npm run openapi\` and keep the regenerated docs/openapi.json in your commit.
Do not run anything against staging or production that writes data. Read-only probes are fine. No paid AI calls, no secrets in code. No model names in code, comments or commits. Visual baselines (PNGs) are regenerated later by the coordinator: update specs, never PNGs.
Commit on ${lane.branch} (small logical commits are fine). Every commit message ends with:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: ${SESSION}
Do NOT push. Do not merge other branches.
${lane.extra || ''}`

const ALL = {
  '3A': {
    owns: 'packages/api/src/content-publish.ts, content-uploads.ts, content-reproject.ts (+ content-reproject-cli.ts), content-visuals.ts, content-media-*.ts, content-publish-rules.ts, content-rules.ts media wiring, packages/store/src/content-store.ts, visual-store.ts, media-store.ts, packages/api/src/assemble.ts (only to instantiate ContentMediaStore), scripts/content-validate.mjs (bundleMediaProblems), scripts/staging-sweep.mjs and packages/e2e/staging/* (visual expectations: 112 lesson + per-DSA), Dockerfile (encoder self-test step only), their tests.',
    extra: 'Order: (1) visuals end to end first — visualsOf + markers kept only for current docs + new TextFormat in TEXT_FORMATS (else reproject silently skips every row) + SiteWriter rows (failure path: never a marker without a row) + liveTexts + reproject counts/idempotence + console upload worker builds trace visuals; commit. (2) then pictures P18/P20b (intake in worker phase, publish replaceUses, MCQ images, flip MCQ_IMAGES_PASS/PICTURE_FILES_FAIL/V11_PUBLISH_READY.media), Postgres bytes as dev/CI fallback, staging bucket waits on O28; commit. Put the exact staging command sequence and expected counts in notes.',
  },
  '3B': {
    owns: 'packages/api/src/practice-routes.ts, prep-routes.ts, content-view.ts, practice.ts, prep.ts, new packages/api/src/media-routes.ts and media-url.ts (+ registration line in server.ts), their tests (learner-visuals.test.ts, lesson-run.test.ts, new media tests).',
    extra: 'Do: embeds=1 query on problem + lesson routes threaded into practice.problem/prep.lesson; without embeds apply withMarkerAlt after the lock in the served language (route test: no body matches /\\[\\[(visual|img):/ without embeds, both languages, all lock states); pictures P23 (HMAC signed URLs, open/signed via 0082 functions, per-lock media in content-view, rate limits, purge hook); openapi. Code against the 3A projection shape in the map (visuals rows written by 3A; media rows by 3A) using fixtures, so your branch builds alone.',
  },
  '3C': {
    owns: 'new packages/web/src/learn/visuals.tsx, packages/web/src/learn/* (data.tsx, LearnLesson.tsx, LearnEditorial.tsx, LearnWorkspace.tsx, LearnApp.tsx, screens.ts) except CodeRun.tsx/code-run.css, packages/web/public/sw.js + sw.test.ts, packages/web/src/fake-api.tsx, new e2e packages/e2e/tests/learn-dryrun.spec.ts, web tests.',
    extra: 'Do: RichText + LazyVisual (alt box with aspect-ratio first, lazy @parikshaa/brand/dryrun + css within 200 px of viewport, kit Loading/Failed, takenDown = alt), useVisual keyed by hash, embeds=1 from the Learn data hooks, wiring in LearnLesson body, LearnEditorial Body + EditorialBrief, LearnWorkspace Editorial (codeLang follows the Code pane), textLang from useTextLang; P35u TL line in the CodePane head (limitsFor semantics); P25b Figure for pictures (srcset 800/1600) in lessons, stems, options, explanations; sw.js READING regex for embeds=1; budgets (dryrun-*.js/css, visuals-*.js; raise LearnWorkspace only if measured need) + a vite-manifest test that LearnWorkspace has no static import of dryrun; wire 3D\'s CodeRun into LearnLesson through brand Markdown codeAction (3D adds the prop; code against the signature `codeAction?: (code: {language: string, text: string}) => ReactNode` and render <CodeRun/> lazily). Mock parity editorial-player-320-dark. 320/390/1440 px, axe.',
  },
  '3D': {
    owns: 'new packages/web/src/learn/CodeRun.tsx + code-run.css, packages/brand/src/markdown.tsx, packages/brand/src/code-view.tsx, Markdown.test.tsx, CodeRun tests, packages/e2e/staging/judge.staging.ts or signed-in.staging.ts ONLY for one new lesson-Run check (coordinate in notes: 3A also edits e2e/staging; add your check in a NEW file packages/e2e/staging/lesson-run.staging.ts instead).',
    extra: 'Do: Markdown prop `codeAction?: (code: {language: string, text: string}) => ReactNode` threaded through CodeTabs, NumberedCode, CopyableCode, with an action slot in code-view.tsx next to copy; CodeRun side tab: lazy ../components/CodeEditor.tsx, stdin box, output (RunOutcome shape from client.runLesson), sign-in gate, messages for 402 plus_required, 409 language_not_offered, 422 not_practicable, 429, 503; does not mount CodeEditor until opened; budgets. Do NOT edit LearnLesson.tsx (3C wires it).',
  },
}

const lanes = args.lanes.map(k => ({ key: k, branch: `claude/lv3-${k.toLowerCase()}`, path: `/home/user/wt/${k.toLowerCase()}`, ...ALL[k] }))

const BUILD = { type: 'object', properties: {
  branch: { type: 'string' }, commits: { type: 'array', items: { type: 'string' } }, files: { type: 'array', items: { type: 'string' } },
  checks: { type: 'string' }, sharedNeeds: { type: 'string' }, staging: { type: 'string' }, notes: { type: 'string' }, done: { type: 'boolean' } },
  required: ['branch', 'commits', 'files', 'checks', 'sharedNeeds', 'staging', 'notes', 'done'] }
const REVIEW = { type: 'object', properties: {
  findings: { type: 'array', items: { type: 'object', properties: {
    severity: { type: 'string', enum: ['blocker', 'should-fix', 'nit'] }, file: { type: 'string' }, line: { type: 'number' },
    problem: { type: 'string' }, evidence: { type: 'string' }, fix: { type: 'string' } }, required: ['severity', 'file', 'problem', 'evidence', 'fix'] } },
  verdict: { type: 'string' } }, required: ['findings', 'verdict'] }

const LENSES = [
  { k: 'correctness', p: 'Correctness, regressions and contract: does the lane meet every checklist/test/Done item of its section in STAGING-FINISH wave 3 and the map? Bugs, edge cases, behaviour changes for existing callers (responses without embeds stay marker-free; old clients unaffected), security (locks, signed URLs, input limits), missing tests, the reproject silent-skip trap, markers without rows, stale docs (inputsHash). Does it match what neighbouring lanes expect (3A rows/projection ↔ 3B embeds/withMarkerAlt ↔ 3C player/data hooks ↔ 3D codeAction)? For UI: English-only chrome, mock parity (docs/learn/mock-v3/app), 320/390/1440 px fit, axe, budgets, lazy chunks.' },
  { k: 'realdata', p: 'Real-data sweep: run the new code against the real repo content (content/launch S0-S5 en + hi) or, for UI, render the real pages in Playwright Chromium (executablePath /opt/pw-browsers/chromium if needed) at 320/390/1440 px with fixtures built from real items, and look for breakage, wrong output, crashes, overflow wider than the screen, slow paths (time them), or counts that do not match the plan (1,672 DSA / ~1,644 trace docs, 112 lesson visuals, 14 tables untouched).' },
]

const results = await pipeline(
  lanes,
  (lane) => agent(COMMON(lane), { label: `build:${lane.key}`, phase: 'Build', schema: BUILD }),
  (built, lane) => parallel(LENSES.map(l => () => agent(
    `Review lane ${lane.key} of STAGING-FINISH wave 3 (repo ${REPO}). Its work is on branch ${lane.branch} in worktree ${lane.path} (git -C ${lane.path} log ${BASE}..HEAD; diff against ${BASE}). Lane spec: ${PLAN} §4 Wave 3 "${lane.key}" + the map ${MAP}. Builder's report: ${JSON.stringify(built)}.\nLens: ${l.p}\nRead-only: do not edit, commit or push. Run tests/builds in that worktree if useful (use flock /tmp/parikshaa-check.lock for full checks). Report only real problems with evidence; no style nits unless they break a repo rule.`,
    { label: `review:${lane.key}:${l.k}`, phase: 'Review', schema: REVIEW }))).then(rs => ({ built, reviews: rs.filter(Boolean) })),
  (r, lane) => {
    const real = r.reviews.flatMap(x => x.findings).filter(f => f.severity !== 'nit')
    if (!real.length) return { lane: lane.key, built: r.built, fixed: null, findings: 0 }
    return agent(`${COMMON(lane)}\n\nYou built lane ${lane.key} (report: ${JSON.stringify(r.built)}). Two reviewers found:\n${JSON.stringify(real, null, 1)}\nVerify each; fix the real ones with tests; re-run the checks under the lock; commit (do not amend). Return the final state; list rejected findings with the reason in notes.`,
      { label: `fix:${lane.key}`, phase: 'Fix', schema: BUILD }).then(f => ({ lane: lane.key, built: r.built, fixed: f, findings: real.length }))
  },
)
return results
