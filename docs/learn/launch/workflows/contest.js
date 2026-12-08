export const meta = {
  name: 'contest-lanes',
  description: 'Proctored contest lanes from docs/learn/CONTEST.md §8 (subset in args): build in own worktree, 2 reviews, fix',
  phases: [
    { title: 'Build', detail: 'lane lead builds and commits in its worktree' },
    { title: 'Review', detail: '2 lenses per lane: correctness/security + real-run' },
    { title: 'Fix', detail: 'apply confirmed findings, new commit' },
  ],
}

// args: { base: '<commit>', lanes: ['C0a', ...] }
const REPO = '/home/user/Parikshaa-AI-Upgrade'
const BASE = args.base
const SPEC = `${REPO}/docs/learn/CONTEST.md`
const SESSION = 'https://claude.ai/code/session_01MiRzQ71GqDTYn97MmQnpJ1'

const COMMON = (lane) => `
Repo ${REPO}: npm workspaces monorepo (TypeScript; packages api, store, core, brand, web, console, runner, e2e...). CLAUDE.md rules apply (you have them).
You are the lead of lane ${lane.key} of the proctored coding contest. Read ${SPEC} fully: §0-§7 are the design (owner ask, flows, screens, data model, API contract, proctoring client, security/privacy), §8.1 the order and rules, §8.2 YOUR lane "${lane.key}" (Owns, shared files you may add to, Kaam, Tests, Done), §9 tracker rows/acceptance, §11 review notes (what the critics changed — they are binding), §12 owner answers (binding, override §9.4/§10). That doc is your spec; names there were checked against the code, but verify every name you use in the real code before relying on it.
Owner context: the owner wants a contest that opens like the Learn DSA workspace, is fully proctored, is set up entirely from the admin console, and where every detail is visible to and downloadable by admin; integrity record is public only after decide + countersign + appeal. Never claim "cheating impossible"; signals are observations, a person decides.
Wave 3 lanes run in parallel and own: content-publish/uploads/reproject/content-store/content-visuals/content-media-*, practice-routes/prep-routes/content-view/practice.ts/prep.ts/media-routes, packages/web/src/learn/*, brand markdown.tsx/code-view.tsx. Do not touch those files. Migrations 0091-0095 are the contest's (0096+ belong to wave 3).
Work ONLY in your own git worktree ${lane.path} on branch ${lane.branch}. If it does not exist: \`cd ${REPO} && git worktree add -B ${lane.branch} ${lane.path} ${BASE} && cd ${lane.path} && npm ci\` (do not symlink node_modules). If it exists (resume), continue from its state.
Shared files: only the ones your lane section lists, only additive; list every shared-file change under sharedNeeds. Never edit docs/PREP-TRACKER.md, docs/LEARN-HANDOFF.md (coordinator does).
Machine: 4 CPUs shared with other lanes. While working run only the tests of files you touch (\`npx vitest run <file>\` from the package dir). Full checks only through the shared lock before each commit:
  \`flock /tmp/parikshaa-check.lock npm run check\` (exit 0); web/console changes also \`flock /tmp/parikshaa-check.lock sh -c 'npm run build:clients && npm run budget && npm run lint:css'\`; route/schema changes also \`flock /tmp/parikshaa-check.lock npm run openapi\` (commit docs/openapi.json).
Nothing against staging/production that writes. No paid AI calls, no secrets in code, no model names in code/comments/commits. Visual baselines (PNGs) are regenerated later by the coordinator.
Commit on ${lane.branch} (small logical commits). Every commit message ends with:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: ${SESSION}
Do NOT push. Do not merge other branches.`

const lanes = args.lanes.map(k => ({ key: k, branch: `claude/contest-${k.toLowerCase()}`, path: `/home/user/wt/${k.toLowerCase()}` }))

const BUILD = { type: 'object', properties: {
  branch: { type: 'string' }, commits: { type: 'array', items: { type: 'string' } }, files: { type: 'array', items: { type: 'string' } },
  checks: { type: 'string' }, sharedNeeds: { type: 'string' }, notes: { type: 'string' }, done: { type: 'boolean' } },
  required: ['branch', 'commits', 'files', 'checks', 'sharedNeeds', 'notes', 'done'] }
const REVIEW = { type: 'object', properties: {
  findings: { type: 'array', items: { type: 'object', properties: {
    severity: { type: 'string', enum: ['blocker', 'should-fix', 'nit'] }, file: { type: 'string' }, line: { type: 'number' },
    problem: { type: 'string' }, evidence: { type: 'string' }, fix: { type: 'string' } }, required: ['severity', 'file', 'problem', 'evidence', 'fix'] } },
  verdict: { type: 'string' } }, required: ['findings', 'verdict'] }

const LENSES = [
  { k: 'correctness', p: 'Correctness, security and contract: does the lane meet every Kaam/Tests/Done item of its §8.2 section and the §4/§5/§6/§7 contract (exact table/route/schema names, RLS, permissions incl. person-only + 2FA, rate limits, audit events, openapi forbidden names, hidden tests never leaving the server, no per-test time/memory for hidden tests, route guards on contest attempts, device lock, sealed media scope)? Bugs, edge cases, regressions for existing exam/practice callers, missing tests.' },
  { k: 'realrun', p: 'Real run: build and run what the lane made — migrations on a fresh DB and on a DB with existing data (local Postgres or the repo test harness), API routes end to end through the test harness, UI pages in Playwright Chromium at 320/390/1440 px (executablePath /opt/pw-browsers/chromium if needed; fake camera flags --use-fake-device-for-media-stream --use-fake-ui-for-media-stream), and an adversarial pass as a cheating contestant against what this lane owns. Report breakage, overflow, crashes, slow paths (time them), and any protection that can be bypassed.' },
]

const results = await pipeline(
  lanes,
  (lane) => agent(COMMON(lane), { label: `build:${lane.key}`, phase: 'Build', schema: BUILD }),
  (built, lane) => parallel(LENSES.map(l => () => agent(
    `Review lane ${lane.key} of the proctored contest (repo ${REPO}). Its work is on branch ${lane.branch} in worktree ${lane.path} (git -C ${lane.path} log ${BASE}..HEAD; diff against ${BASE}). Spec: ${SPEC} §8.2 "${lane.key}" + the contract sections it cites + §11. Builder's report: ${JSON.stringify(built)}.\nLens: ${l.p}\nRead-only: do not edit, commit or push. Use flock /tmp/parikshaa-check.lock for full checks. Report only real problems with evidence.`,
    { label: `review:${lane.key}:${l.k}`, phase: 'Review', schema: REVIEW }))).then(rs => ({ built, reviews: rs.filter(Boolean) })),
  (r, lane) => {
    const real = r.reviews.flatMap(x => x.findings).filter(f => f.severity !== 'nit')
    if (!real.length) return { lane: lane.key, built: r.built, fixed: null, findings: 0 }
    return agent(`${COMMON(lane)}\n\nYou built lane ${lane.key} (report: ${JSON.stringify(r.built)}). Two reviewers found:\n${JSON.stringify(real, null, 1)}\nVerify each; fix the real ones with tests; re-run the checks under the lock; commit (do not amend). List rejected findings with the reason in notes.`,
      { label: `fix:${lane.key}`, phase: 'Fix', schema: BUILD }).then(f => ({ lane: lane.key, built: r.built, fixed: f, findings: real.length }))
  },
)
return results
