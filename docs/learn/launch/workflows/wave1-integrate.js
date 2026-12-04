export const meta = {
  name: 'wave1-integrate',
  description: 'Merge the 8 wave-1 lane branches + cross-lane fixes in one integration worktree, full checks, then an independent integration review and fix',
  phases: [
    { title: 'Integrate', detail: 'merge lanes, resolve, cross-lane fixes, checks, docs' },
    { title: 'Review', detail: 'independent end-to-end review of the merged tree' },
    { title: 'Fix', detail: 'apply confirmed findings' },
  ],
}

const REPO = '/home/user/Parikshaa-AI-Upgrade'
const WT = '/home/user/wt/int'
const BASE = args.base
const LANES = ['1F', '1E', '1D', '1A', '1B', '1C', '1G', '1H']
const SIGN = `Every commit message ends with:
Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01MiRzQ5zmXw3zZ9rBBSsHwD`

const TASK = `You are the integrator of wave 1 of ${REPO}/docs/learn/launch/STAGING-FINISH.md (read §2, §3, §4 wave 1 lanes 1A–1H, §5, §9). Owner decisions in docs/LEARN-HANDOFF.md §5 (3 Dec bullets, decisions 1–11) apply.
Setup: \`cd ${REPO} && git worktree add -B claude/lv2-int ${WT} ${BASE} && cd ${WT} && npm ci\` (if it exists, continue from its state). Work only there. Do NOT push, do not touch ${REPO}'s own checkout.
1) Merge, in this order, with \`git merge --no-ff\` (one merge commit each): ${LANES.map(l => 'claude/lv2-' + l.toLowerCase()).join(', ')}. Each lane was built from aa190bf5 (same tree as a825ad60 on the base). Resolve conflicts keeping BOTH sides' intent (shared files: docs/openapi.json → regenerate later with npm run openapi; package-lock.json → npm install to reconcile; packages/store/src/index.ts; packages/brand/package.json exports; tests). Read each lane's last commits to understand it.
2) Cross-lane fixes the lanes left for integration (verify each, then do it):
  a) 1B→1C: the e2e stack now keeps Sahayak's AI open by default (tutorSoon only when SAHAYAK=soon), so the history's nextHint.soon is false, and 1C's packages/e2e/tests/learn-ai-soon.spec.ts expects "Hint 2 · Coming soon in paid plan". Fix in the spec (route-fulfil GET /api/practice/<site>/problems/<slug>/tutor like /plus is mocked, nextHint.soon = !(level===1 && credits===0)), not in product code, unless the product UI really misreads a real server.
  b) 1A→1D: 1A's published lesson callouts contain paragraphs, lists, **Q:**/**A:** paragraphs and in 2 sections a GFM table quoted line by line ("> | a | b |"); loop-state labels are inline code at the start of an ordered-list item. Prove 1D's renderer draws them: take 5 real lessons from content/launch (one per stage S1–S5, incl. the 2 with a quoted table), run them through 1A's publish projection (lessonBody / the publish path), render with @parikshaa/brand Markdown (or the API copy content-markdown.ts), and check: each [!SUMMARY]/[!WARNING]/[!INTERVIEW] becomes a callout (no literal "[!SUMMARY]" text), the quoted table is a <table>, no raw "|" paragraph. Fix whichever side is wrong; add a test with one real fixture.
  c) 1G→pilot: with 1G's new long-editorial gates, run \`node scripts/content-validate.mjs <each of the 10 pilot problem dirs> --no-run\` (dirs: git -C ${WT} show --stat 65dba217) — 1G reported first-broken-entry's English editorial never says "time complexity" (Hinglish: "samay"/"time complexity"); fix the content minimally (a real sentence in the Testing/complexity part of BOTH files, keep EN/HG in step) and any other pilot failure.
  d) Run the whole launch corpus through the gates: \`node scripts/content-validate.mjs content/launch --no-run\` must PASS all items (1,792 + pilot changes).
  e) 1A→docs/STAGING.md: replace the reproject paragraph with 1A's commands (content-import.yml input reproject=dry-run|only|import) and expected counts (2,711 problem rows, 120 lessons, 24 modules), and fix STAGING-ACCEPTANCE.md where it says the API uses "Fastify trustProxy: 2" (1B: the API turns TRUST_PROXY_HOPS into its own trust function trustHops; a bare number in Fastify 5.12 trusts nothing).
  f) 1E: also export visual.ts and visual-layout.ts from packages/core/src/index.ts (2 lines) if it type-checks cleanly.
3) Checks on the final tree (one at a time, through the lock): \`flock /tmp/parikshaa-check.lock npm run check\` (exit 0; if store/DB tests time out at 10 s, rerun only those files and say so), \`npm run build:clients && npm run budget\` (exit 0; if a budget line must rise, it must be on purpose — say which and why), \`npm run openapi\` (keep docs/openapi.json), \`npm run lint:css\` if it exists, \`node scripts/content-schemas.mjs --check\` if it exists.
4) Docs (CLAUDE.md "Keep the prep tracker true"): in docs/PREP-TRACKER.md update the rows the wave touched — 142q (H3 built: overlays + reproject CLI; staging write pending), 142r (✅ if tests), 142t, 142u, 142v (partly: callouts/tabs/player/storage built, screens in wave 2/3), 142w (gates, seo field, depth script, writer kit v1, 2 pilot briefs; intake/briefs S0–S5 in 2G), 142x (suite built; staging run after deploy), P12/P04/P15 notes under 142c/142v — status icons, "Kahan" code paths, honest notes of what is missing, and "Ek nazar me" counts if a counted row changed. Hinglish like the rest of the file. Add a "Faisle" row for integration decisions you or the lanes made that differ from the plan (e.g. 1E: variables/output as text below the drawing; 1A: only summary/misconception/interview become callouts; 1G: quick check min(5,max(3,quiz_mcq))). Do NOT edit docs/LEARN-HANDOFF.md or docs/HANDOFF.md (coordinator).
5) Commit (merge commits + one or more fix/docs commits). ${SIGN}
Return a compact report.`

const REPORT = { type: 'object', properties: {
  head: { type: 'string' }, merged: { type: 'array', items: { type: 'string' } }, conflicts: { type: 'string' },
  crossFixes: { type: 'string' }, checks: { type: 'string' }, budgetChanges: { type: 'string' }, docs: { type: 'string' },
  stagingSteps: { type: 'string' }, openIssues: { type: 'string' }, done: { type: 'boolean' } },
  required: ['head', 'merged', 'conflicts', 'crossFixes', 'checks', 'budgetChanges', 'docs', 'stagingSteps', 'openIssues', 'done'] }
const REVIEW = { type: 'object', properties: { findings: { type: 'array', items: { type: 'object', properties: {
  severity: { type: 'string', enum: ['blocker', 'should-fix', 'nit'] }, file: { type: 'string' }, problem: { type: 'string' }, evidence: { type: 'string' }, fix: { type: 'string' } },
  required: ['severity', 'file', 'problem', 'evidence', 'fix'] } }, verdict: { type: 'string' } }, required: ['findings', 'verdict'] }

phase('Integrate')
const rep = await agent(TASK, { label: 'integrate', phase: 'Integrate', schema: REPORT })
phase('Review')
const reviews = await parallel([
  ['seams', 'Cross-lane seams: API ↔ client.ts ↔ web (1B/0C/1C), publish ↔ renderer (1A/1D), player/core/storage types (1E/1F), gates ↔ pilot content (1G), acceptance suite ↔ API health/sha/noindex (1H/1B). Look for type mismatches hidden by optional fields, behaviour that only one side implements, and merge-resolution mistakes (a lane change lost in a conflict).'],
  ['regressions', 'Regressions for learners on staging after this merges: responses without textLang byte-for-byte as before where the plan promises it; locks (editorial, premium) and hidden tests never leak in either language; AI endpoints 403 coming_soon with 0 model calls; Learn UI English; nothing in the merge breaks the existing 1,792 live items (run the publish projection over a sample of real content and compare).'],
].map(([k, p]) => () => agent(`Independent reviewer (${k}) of the wave-1 integration in worktree ${WT} (branch claude/lv2-int, base ${BASE}). Integrator's report: ${JSON.stringify(rep)}\nSpec: ${REPO}/docs/learn/launch/STAGING-FINISH.md §3–§5, §9.\nFocus: ${p}\nRead diffs (git -C ${WT} log --oneline ${BASE}..HEAD; git diff ${BASE}..HEAD -- <paths>) and the code. You may run single test files and small scratch scripts under /tmp/claude-0/int-review-${k}/. Do not edit or commit in the worktree. Report only confident findings with evidence.`,
  { label: `review:${k}`, phase: 'Review', schema: REVIEW })))
phase('Fix')
const must = reviews.filter(Boolean).flatMap(r => r.findings).filter(f => f.severity !== 'nit')
let fix = null
if (must.length) fix = await agent(`You are the wave-1 integrator again (worktree ${WT}, branch claude/lv2-int). Two reviewers found:\n${JSON.stringify(must, null, 1)}\nVerify each; fix the real ones (reject with evidence otherwise); rerun the full checks through the lock (npm run check; build:clients + budget if web/brand/console changed; openapi if API routes changed); new commit(s). ${SIGN}\nDo not push.`, { label: 'fix', phase: 'Fix', schema: REPORT })
return { rep, findings: must.length, nits: reviews.filter(Boolean).flatMap(r => r.findings).filter(f => f.severity === 'nit').length, fix }
