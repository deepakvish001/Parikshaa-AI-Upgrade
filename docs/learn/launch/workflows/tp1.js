export const meta = {
  name: 'tp1-lanes',
  description: 'TUF-parity TP1 lanes (subset in args): build in own worktree, 2 independent reviews, fix; lanes in args.lanes run as a pipeline, args.after lanes run after them',
  phases: [
    { title: 'Build', detail: 'lane lead builds, commits and pushes its branch' },
    { title: 'Review', detail: '2 lenses per lane: correctness + contract, UI/real-data/a11y' },
    { title: 'Fix', detail: 'apply confirmed findings, new commit, push' },
  ],
}

// args: { base: '<commit>', lanes: ['S0a','S0b'], after: ['S0c'] }
const REPO = '/home/user/Parikshaa-AI-Upgrade'
const PLAN = `${REPO}/docs/learn/launch/tp1/TP1-PLAN.md`
const MAPS = `${REPO}/docs/learn/launch/tp1/map-*.md`
const SESSION = 'https://claude.ai/code/session_01MiRzQ8WvZJoGqeUgs8mki5'
const BASE = args.base

const ALL = {
  S0a: { branch: 'claude/tp1-en', sec: '§3 "S0a: English-only UI"' },
  S0b: { branch: 'claude/tp1-api', sec: '§3 "S0b: contract"' },
  S0c: { branch: 'claude/tp1-seam', sec: '§3 "S0c: glue" (merge origin/claude/tp1-en then origin/claude/tp1-api into your branch with normal merges, then do the glue)' },
  L1: { branch: 'claude/tp1-l1', sec: '§4 "L1"' },
  L2a: { branch: 'claude/tp1-l2a', sec: '§5 "L2a"' },
  L2b: { branch: 'claude/tp1-l2b', sec: '§6 "L2b"' },
  L6: { branch: 'claude/tp1-l6', sec: '§7 "L6"' },
  L4a: { branch: 'claude/tp1-l4a', sec: '§8 "L4a"' },
  L3: { branch: 'claude/tp1-l3', sec: '§9 "L3"' },
  L4b: { branch: 'claude/tp1-l4b', sec: '§10 "L4b"' },
  L7: { branch: 'claude/tp1-l7', sec: '§11 "L7"' },
  L5a: { branch: 'claude/tp1-l5a', sec: '§12 "L5a"' },
  L5b: { branch: 'claude/tp1-l5b', sec: '§13 "L5b"' },
}
const lane = (k) => ({ key: k, path: `/home/user/wt/tp1-${k.toLowerCase()}`, ...ALL[k] })

const COMMON = (l) => `
Repo ${REPO}: npm workspaces monorepo (TypeScript; api, store, core, brand, web, console, runner, e2e). CLAUDE.md rules apply (you have them).
You are the lead of TP1 lane ${l.key} (TUF-parity phase 1, owner: "TP1 shuru karo aur complete karo"). Read ${PLAN} §0 (ground rules: you MUST follow them), §2, and your section ${l.sec} fully, plus the map files it cites (${MAPS}) and every repo doc/line it points to. Owner decisions: the whole UI (Learn + console chrome) is English only; content is English + Hinglish only; UI refined like the reference pattern (docs/learn/TUF-STUDY-DEC.md) but our own brand (no TUF name/logo/copy/colour/feature names); everything controllable from the admin console. Design truth: docs/learn/DESIGN-SYSTEM.md + mock docs/learn/mock-v3/app.
Work ONLY in your git worktree ${l.path} on branch ${l.branch}. If it does not exist: \`cd ${REPO} && git fetch -q origin && git worktree add -B ${l.branch} ${l.path} ${BASE} && cd ${l.path} && npm ci\` (do not symlink node_modules). If it exists (resume), continue from its state (git log, git status) and do not redo committed work. If origin/${l.branch} exists and is ahead, start from it.
Earlier TP1 lanes are already merged into ${BASE} (or into origin/claude/tp1-int if your section says you build on it): use the seam contract, never re-implement it. Lanes that run beside you own other files (see the plan's owned-files lists): never edit their files; if you need something from them, write it under sharedNeeds.
Owner (16 Dec): after the seam ALL TP1 lanes run at the same time from ${BASE}. If your section says you build on another lane (L3/L4b/L7 consume L4a; L2a/L2b consume L1's store), code against the seam contract (core types, store interface, typed routes/stubs, client methods, fake-api fixtures) and do not wait for that lane; the coordinator joins them at integrate. Never edit a file another lane owns.
Machine: 4 CPUs and 16 GB RAM shared with up to 9 other lanes: keep test runs small and never run two heavy commands at once. While working run only the tests of files you touch (\`npx vitest run <file>\` in the package dir). Full checks only under the shared lock, before each push:
  \`flock /tmp/tp1-check.lock npm run check\` (exit 0 required); web/brand/console changes also \`flock /tmp/tp1-check.lock sh -c 'npm run build:clients && npm run budget'\` (and \`npm run lint:css\` when CSS changed); API route/schema change also \`flock /tmp/tp1-check.lock npm run openapi\` and commit the regenerated docs/openapi.json.
Nothing against staging or production that writes data. No paid AI calls, no secrets, no model names in code/comments/commits. Visual baseline PNGs are regenerated later by the coordinator: update specs, never PNGs; list the shots you changed in notes. Never edit docs/PREP-TRACKER.md, docs/LEARN-HANDOFF.md, docs/HANDOFF.md or the plan (coordinator does).
Commit in small logical commits; every message ends with:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: ${SESSION}
After each green slice push your branch: \`git push -u origin ${l.branch}\` (retry network errors up to 4 times with backoff; never force-push, never push any other branch).`

const BUILD = { type: 'object', properties: {
  branch: { type: 'string' }, head: { type: 'string' }, commits: { type: 'array', items: { type: 'string' } }, files: { type: 'array', items: { type: 'string' } },
  checks: { type: 'string' }, sharedNeeds: { type: 'string' }, shots: { type: 'string' }, notes: { type: 'string' }, done: { type: 'boolean' } },
  required: ['branch', 'head', 'commits', 'files', 'checks', 'sharedNeeds', 'shots', 'notes', 'done'] }
const REVIEW = { type: 'object', properties: {
  findings: { type: 'array', items: { type: 'object', properties: {
    severity: { type: 'string', enum: ['blocker', 'should-fix', 'nit'] }, file: { type: 'string' }, line: { type: 'number' },
    problem: { type: 'string' }, evidence: { type: 'string' }, fix: { type: 'string' } }, required: ['severity', 'file', 'problem', 'evidence', 'fix'] } },
  verdict: { type: 'string' } }, required: ['findings', 'verdict'] }

const LENSES = [
  { k: 'correctness', p: 'Correctness, contract and completeness: does the lane meet every checklist item, test and Done criterion of its plan section and the ground rules of §0 (English-only chrome, EN + Hinglish content, admin control, no hard-coded catalog, migrations only where allowed, file ownership, shared-hub marker blocks)? Bugs, edge cases, regressions for existing callers, security (permissions, 2FA on publish, input limits, person-only console routes), missing tests, openapi/budget drift, TUF names.' },
  { k: 'ui-realdata', p: 'UI and real data: render the changed pages (Learn web and/or console) in Playwright Chromium (require("playwright"); executablePath /opt/pw-browsers/chromium if needed) at 390 and 1440 px, light and dark, against the dev/fake API or fixtures built from real repo content (content/launch), and check: mock parity (docs/learn/mock-v3/app) and DESIGN-SYSTEM rules, the 5 states, phone layout <= 860 px (no overflow wider than the screen), keyboard path, axe WCAG 2.2 AA (0 serious/critical), lazy chunks and budgets, and that real data (counts, slugs, both languages) shows correctly. For backend-only lanes, run the real store/API against PGlite with real content and check outputs and timings.' },
]

const run = (l) => agent(COMMON(l), { label: `build:${l.key}`, phase: 'Build', schema: BUILD })
  .then(built => parallel(LENSES.map(x => () => agent(
    `Review TP1 lane ${l.key} (repo ${REPO}). Work is on branch ${l.branch} in worktree ${l.path} (git -C ${l.path} log ${BASE}..HEAD; diff against ${BASE}). Spec: ${PLAN} §0 + ${l.sec}. Builder's report: ${JSON.stringify(built)}.\nLens: ${x.p}\nRead-only: do not edit, commit or push. Run tests/builds in that worktree if useful (full checks only under flock /tmp/tp1-check.lock). Report only real problems with evidence.`,
    { label: `review:${l.key}:${x.k}`, phase: 'Review', schema: REVIEW }))).then(rs => ({ built, reviews: rs.filter(Boolean) })))
  .then(r => {
    const real = r.reviews.flatMap(x => x.findings).filter(f => f.severity !== 'nit')
    if (!real.length) return { lane: l.key, built: r.built, fixed: null, findings: 0 }
    return agent(`${COMMON(l)}\n\nYou built lane ${l.key} (report: ${JSON.stringify(r.built)}). Two reviewers found:\n${JSON.stringify(real, null, 1)}\nVerify each; fix the real ones with tests; re-run the checks under the lock; commit (do not amend) and push. Return the final state; list rejected findings with the reason in notes.`,
      { label: `fix:${l.key}`, phase: 'Fix', schema: BUILD }).then(f => ({ lane: l.key, built: r.built, fixed: f, findings: real.length }))
  })

const first = await pipeline(args.lanes.map(lane), (l) => run(l))
const after = []
for (const k of (args.after || [])) after.push(await run(lane(k)))
return { first, after }
