export const meta = {
  name: 'wave2-lanes',
  description: 'STAGING-FINISH wave 2 lanes (subset given in args): build in own worktree, 2 independent reviews, fix',
  phases: [
    { title: 'Build', detail: 'lane lead builds and commits in its worktree' },
    { title: 'Review', detail: '2 lenses per lane: correctness + contract, real-data sweep' },
    { title: 'Fix', detail: 'apply confirmed findings, new commit' },
  ],
}

const REPO = '/home/user/Parikshaa-AI-Upgrade'
const BASE = args.base
const PLAN = `${REPO}/docs/learn/launch/STAGING-FINISH.md`

const DECISIONS = `Owner decisions in force (docs/LEARN-HANDOFF.md §5, the "3 Dec" bullets, decisions 1-11): launch is free; AI parts show "Coming soon in paid plan"; Learn UI is English only, content English + Hinglish; pictures in full and the lesson renders like the mock (docs/learn/mock-v3/app); work in parallel. Decision 11 (supersedes STAGING-FINISH §6.1 numbers): DSA editorials are written by Claude, length by level, not filler: L0 ~3k, L1 ~5-6k, L2 8-10k, L3 10k+ words, EDITORIAL-STYLE structure; lessons are written by the owner's writers in English (writer kit), Claude gives briefs, Hinglish translation, SEO and rich upload.`

const COMMON = (lane) => `
Repo ${REPO}: npm workspaces monorepo (TypeScript; packages api, store, core, brand, web, console, runner, e2e...). Rules in CLAUDE.md apply (you already have it).
You are the lead of lane ${lane.key}. Read ${PLAN} §2 (how lanes work), §3 (rich format v1 contract), §5 (file ownership table) and YOUR lane section "${lane.key}" in §4 fully, plus every doc/line it points to (NEXT-UI, PLAN, tracker rows). That section is your spec: "Owns" = files you may change; "Kaam" = work; "Tests" = tests to add; "Done" = done criteria. Line numbers there may have drifted: find the code by name.
${DECISIONS}
Work ONLY in your own git worktree ${lane.path} on branch ${lane.branch}. If it does not exist: \`cd ${REPO} && git worktree add -B ${lane.branch} ${lane.path} ${BASE} && cd ${lane.path} && npm ci\` (do not symlink node_modules). If it exists (resume), continue from its state.
Shared files (bundle-budget.json, docs/openapi.json, docs/PREP-TRACKER.md, docs/LEARN-HANDOFF.md, NEXT-UI, DESIGN-SYSTEM.md, STAGING-FINISH.md, root package.json + package-lock.json, packages/*/package.json scripts/exports, tsconfig include, .github/workflows/ci.yml): only ADD to them if your work truly needs it, and list the change in your return under sharedNeeds; never edit docs/PREP-TRACKER.md or docs/LEARN-HANDOFF.md (coordinator does). Never touch files owned by another lane in this wave (see §5) — if you need something from another lane, write it under sharedNeeds/notes instead.
Machine: 4 CPUs shared with ~7 other lanes. While working run only the tests of files you touch (look at each package's "test" script; usually \`npx vitest run <file>\` from the package dir). Full checks only through the shared lock, before each commit:
  \`flock /tmp/parikshaa-check.lock npm run check\` (exit 0 required); web/brand/console changes also \`flock /tmp/parikshaa-check.lock sh -c 'npm run build:clients && npm run budget'\`; API route/schema change also \`flock /tmp/parikshaa-check.lock npm run openapi\` and keep the regenerated docs/openapi.json in your commit.
Do not run anything against staging or production that writes data unless your lane section says so (read-only probes of staging are allowed). No paid AI calls, no secrets in code. No model names in code, comments or commits.
Commit on ${lane.branch} (small logical commits are fine). Every commit message ends with:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01MiRzQ8WVmQm6VwzhuYBimk
Do NOT push. Do not merge other branches.
${lane.extra || ''}`

const WAVE = `Wave 1 (lanes 1A-1H) is merged to main and live on staging (#137, #138): Hinglish rows, rich lesson render (callouts, STEPS, tables, CodeTabs), dry-run player (1E) and visuals storage (1F), writer kit + long-editorial gates (1G), staging acceptance suite (1H, docs/learn/launch/STAGING-ACCEPTANCE.md). Build on that code; read it before changing anything it owns. Visual baselines are regenerated later by the coordinator (visual-update workflow): update e2e specs and visual test files, never PNGs. Migrations: check the real highest number in packages/store/migrations before naming yours (the plan names 0090 for 2A). Anything against staging that writes (imports, VM CLI, reproject) is run later by the coordinator: build the code, flags and tests, and put the exact staging commands and expected counts in notes.`
const ALL = {
  '2A': { extra: `${WAVE}\nYour FIRST commit is the seam (migration + store method for seo), so lane 2C can read it; say its hash in notes.` },
  '2B': { extra: WAVE },
  '2C': { extra: `${WAVE}\nLane 2A (parallel) adds the seo migration + store method as its first commit; code against the shape in STAGING-FINISH §4 2A and keep the field optional so your branch builds alone.` },
  '2D': { extra: WAVE },
  '2E': { extra: WAVE },
  '2F': { extra: WAVE },
  '2G': { extra: `${WAVE}\nOWNER DECISION (6 Dec 2026): content is no longer Claude's job; the owner's team uploads it through the admin panel. Build ONLY the tooling of your section (scripts/content-intake.mjs, scripts/content-from-docs.mjs, content-intake.test.ts, and the doc pages that explain them). Do NOT write the S0-S5 chapter briefs and do not edit content/launch. Done = the pilot's 10 items pass the gates through intake, and the converter turns docs/content/templates/lesson.md + quiz.md into a valid lesson item.` },
  '2H': { extra: WAVE },
}

const lanes = args.lanes.map(k => ({ key: k, branch: `claude/lv2-${k.toLowerCase()}`, path: `/home/user/wt/${k.toLowerCase()}`, ...ALL[k] }))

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
  { k: 'correctness', p: 'Correctness, regressions and contract: does the lane meet every "Kaam"/"Tests"/"Done" item of its section? Bugs, edge cases, behaviour changes for existing callers (responses without new params stay the same where the plan says so), security (auth, locks, input limits), missing tests. Does it follow STAGING-FINISH §3 (format v1) and match what neighbouring wave-2 lanes expect (read their §4 sections and §5 file ownership: 2A store/publish ↔ 2C API ↔ 2D/2E/2F web ↔ 2B import CLI ↔ 2G/2H as named)? For UI: English-only chrome, mock parity (docs/learn/mock-v3/app), 320/390/1440 px fit, axe.' },
  { k: 'realdata', p: 'Real-data sweep: run the new code against the real repo content (content/launch S0-S5 en + hi, content/samples) or, for UI, render the real pages in Playwright Chromium at 320/390/1440 px, and look for breakage, wrong output, crashes, overflow wider than the screen, slow paths (time them), or counts that do not match the plan.' },
]

const results = await pipeline(lanes,
  lane => agent(COMMON(lane), { label: `build:${lane.key}`, phase: 'Build', schema: BUILD }),
  (built, lane) => parallel(LENSES.map(l => () => agent(`You are an independent, skeptical reviewer (lens: ${l.k}) of lane ${lane.key}, worktree ${lane.path}, branch ${lane.branch}.
Spec: ${PLAN} §3, §5 and §4 section "${lane.key}". ${DECISIONS}
Lane-specific note given to the builder: ${lane.extra || '(none)'}
Builder's report: ${JSON.stringify(built)}
See the work: \`cd ${lane.path} && git log --oneline ${BASE}..HEAD && git diff ${BASE}..HEAD --stat\` then read the diffs and the touched code + callers.
Lens: ${l.p}
You may run single test files (from the package dir: npx vitest run <file>). Do NOT edit or commit anything in the worktree. Report only findings you are confident are real, each with concrete evidence (file:line, command output) and a fix.`,
    { label: `review:${lane.key}:${l.k}`, phase: 'Review', schema: REVIEW }))).then(reviews => ({ built, reviews: reviews.filter(Boolean) })),
  ({ built, reviews }, lane) => {
    const must = reviews.flatMap(r => r.findings || []).filter(f => f.severity !== 'nit')
    const nits = reviews.flatMap(r => r.findings || []).filter(f => f.severity === 'nit')
    if (!must.length) return { lane: lane.key, built, findings: 0, nits, fix: null }
    return agent(`You are again the lead of lane ${lane.key} (worktree ${lane.path}, branch ${lane.branch}). Reviewers found these issues:\n${JSON.stringify(must, null, 2)}\nVerify each yourself; fix the real ones; for any you reject, say why with evidence. Then rerun the checks (through the lock) and commit (new commit, no amend).\n${COMMON(lane)}`,
      { label: `fix:${lane.key}`, phase: 'Fix', schema: BUILD }).then(fix => ({ lane: lane.key, built, findings: must.length, nits, fix }))
  })
return results
