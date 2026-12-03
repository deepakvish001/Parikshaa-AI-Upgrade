export const meta = {
  name: 'wave1-lanes',
  description: 'STAGING-FINISH wave 1 lanes (subset given in args): build in own worktree, 3 independent reviews, fix',
  phases: [
    { title: 'Build', detail: 'lane lead builds and commits in its worktree' },
    { title: 'Review', detail: '3 lenses per lane: correctness, contract/UI, real-data sweep' },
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
Do not run anything against staging or production that writes data unless your lane section says so (1H's probes are allowed). No paid AI calls, no secrets in code. No model names in code, comments or commits.
Commit on ${lane.branch} (small logical commits are fine). Every commit message ends with:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01MiRzQ5zmXw3zZ9rBBSsHwD
Do NOT push. Do not merge other branches.
${lane.extra || ''}`

const ALL = {
  '1A': { extra: `Note: staging reproject (dry run → --write) is done later by the coordinator; you build the code, the CLI flags and the tests, and write in notes the exact staging commands + expected counts (2,711 problem rows, 120 lessons, 6 tracks, 24 modules).` },
  '1B': { extra: `Seam already in client.ts (lane 0C added optional types PlusOverview.ai, nextHint.soon, textLang option, textLanguage/textLanguages). Make the API match them. Remember \`npm run openapi\`.` },
  '1C': { extra: `Lane 1B (parallel) makes the API send ai:"soon" etc.; you consume the client.ts seam types (0C). Visual baselines are regenerated later by the coordinator through the visual-update workflow: update the e2e specs and the visual test file, not the PNGs. The UI must say exactly "Coming soon in paid plan".` },
  '1D': { extra: `Lane 0D already fixed the infinite loop in blocks() (paragraph branch always takes its first line; api copy flags such lines as "stray"); keep it. Also fold in 0D review nits: use the escape \\u2028 instead of the raw invisible U+2028 character in packages/web/src/components/Markdown.test.tsx (input, expected HTML, fuzz token list); rename the parity test in content-markdown.test.ts that still says "the lines that stop it"; and fix inline()/cells() worst cases that 0D measured: a long run of backticks is cubic (8000 backticks + 8000 letters = 73 s) — make inline parsing linear (content-markdown.ts has a linear inlinePieces() scanner you can mirror), with a timing test. Budget: if Markdown pushes data-*.js over 17 KB, prefer its own chunk; raising a budget must be deliberate and listed under sharedNeeds with numbers.` },
  '1E': { extra: `The player is consumed later by 3C; build it with fixtures and tests now. Mock reference: docs/learn/mock-v3/app/src/ui/dryrun.tsx.` },
  '1F': { extra: `Check the real highest migration number in packages/store/migrations (numbers are not contiguous; the plan says 0081 — use 0081 if free, otherwise the next free number below 0088 and say which).` },
  '1G': { extra: `IMPORTANT changes from decision 11 (they override STAGING-FINISH §6.1 / §6.3 / §7 item 3):
- Editorial length targets by level for form "long" (both languages, words counted without code blocks): L0 3,000 · L1 5,500 · L2 9,500 · L3 11,000; gate ERROR below 85% (2,550 / 4,675 / 8,075 / 9,350); schema max stays 12,000+ (raise if needed so L3 fits). The L0 800 cap stays only for form "standard". Existing standard items must still PASS unchanged.
- Writer kit (WRITER-GUIDE.md, templates, briefs) is for LESSONS only (owner's writers write English lessons in the Markdown template: front-matter slug/title/stage/chapter, "## [kind] Heading" sections, > [!NOTE] callouts, > [!STEPS] slides, \`\`\`cpp run blocks, ![alt](images/x.webp "caption") pictures (WebP/PNG, >= 1600 px wide, alt + caption, no SVG), 3-5 quick-check questions; one folder/zip per chapter). Pilot briefs: the 2 lessons named in STAGING-FINISH §6.3 (S1 dohraao-decisions, S2 dohraao-arrays) instead of 10 editorial briefs; plus the brief generator script able to produce briefs for every S0-S5 chapter's lesson.
- DSA editorials are written by Claude: update docs/content/prompts/dsa-problem.md, docs/learn/EDITORIAL-STYLE.md, docs/content/INSTRUCTIONS.md, FACTORY.md, DSA-CP.md lines named in the plan to the decision-11 lengths and depth rules (§6.1 depth bullets still apply, scaled to level) so the editorial pilot can use them.
- Depth script scripts/content-editorial-depth.mjs as in §6.2 item 3 (scaled to level).
- Lane 0D changed the renderer: a line that only looks like a fence/heading start is now shown as plain text (gate still flags it as "stray", message "shows as plain text on Learn's page"). Update docs/content/CONTENT-FORMAT.md §2d (~line 120), the L15 row (~236) and the gate table (~543) that still say the renderer "cannot get past" such lines.
- A DSA editorial pilot is being written in parallel on branch claude/lv2-edpilot (10 problems of STAGING-FINISH §6.3, form "long", the targets above). Your gates must accept them; do not edit content/launch.` },
  '1H': { extra: `Browser here: Playwright Chromium is preinstalled (require('playwright') works; executablePath '/opt/pw-browsers/chromium' if a pinned version is used). Staging: https://staging.parikshaa.org and API https://api.staging.parikshaa.org (curl may hit a Vercel "Security Checkpoint"; Playwright Chromium works: open a page then fetch from it). Run the read-only tiers (T0, T1 catalogue, T2 for a few pages) against staging to prove the suite works and put the report numbers in notes; the XFF probe (11 wrong sign-ins with addresses xff-probe-<ts>@example.invalid) is allowed once. Do not sign up learners or submit to the judge in this lane (T3 runs later at night IST).` },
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
  { k: 'correctness', p: 'Correctness and regressions: does the lane meet every "Kaam"/"Tests"/"Done" item of its section? Bugs, edge cases, behaviour changes for existing callers (e.g. responses without the new param must stay byte-for-byte the same where the plan says so), security (RLS, locks, hidden tests, auth), and are the new tests meaningful (would they fail without the change)?' },
  { k: 'contract', p: 'Contract and integration: does it follow STAGING-FINISH §3 (format v1) and match what neighbouring lanes in the same wave expect (read their §4 sections: 1A publish ↔ 1D renderer ↔ 1G writer format; 1B API ↔ 1C web ↔ client.ts seam; 1E player ↔ 1F storage)? For UI: tokens only (docs/learn/DESIGN-SYSTEM.md), a11y (roles, labels, keyboard, contrast), 320/390/1440 layouts, bundle budget. For API: types, openapi, error codes. Did it touch files it does not own?' },
  { k: 'realdata', p: 'Real-data sweep: run the new code against the real repo content (content/launch S0-S5 en + hi, content/samples) or, for lane 1H, against staging read-only, and look for breakage, wrong output, crashes, performance problems (time it), or counts that do not match the plan (e.g. 14 table visuals, 112 frames docs, 1,672 traces, 841 quiz, 198 hands-on). Write small scratch scripts under /tmp/claude-0/review-<lane>/ — never in the worktree.' },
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
    return agent(`You are again the lead of lane ${lane.key} (worktree ${lane.path}, branch ${lane.branch}). Three reviewers found these issues:\n${JSON.stringify(must, null, 2)}\nVerify each yourself; fix the real ones; for any you reject, say why with evidence. Then rerun the checks (through the lock) and commit (new commit, no amend).\n${COMMON(lane)}`,
      { label: `fix:${lane.key}`, phase: 'Fix', schema: BUILD }).then(fix => ({ lane: lane.key, built, findings: must.length, nits, fix }))
  })
return results
