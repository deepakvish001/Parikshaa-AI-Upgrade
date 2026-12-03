export const meta = {
  name: 'dsa-editorial-pilot',
  description: 'Decision 11 pilot: 10 long DSA editorials (EN + Hinglish) by level, sonnet drafts, opus review, fix, measure',
  phases: [
    { title: 'Draft EN', detail: 'sonnet writes the English editorial to the level target' },
    { title: 'Hinglish', detail: 'sonnet translates to editorial.hg.md' },
    { title: 'Review', detail: 'opus critic: correctness, depth, style, examples rerun' },
    { title: 'Fix', detail: 'sonnet applies confirmed findings, validator --no-run' },
  ],
}
const WT = '/home/user/wt/edpilot'
const TARGET = { L0: 3000, L1: 5500, L2: 9500, L3: 11000 }
const DEPTH = {
  L0: 'at least 2 "Note" boxes, 2 fully worked examples (input → every step → output), 1 wrong approach shown with the wrong output it gives, the direct approach, 1 solved variant, a short "why it is correct" paragraph, common mistakes with the verdict they cause (WA/TLE/RE/CE), input reading in C++ and Java explained.',
  L1: 'at least 3 "Note" boxes, 3 "Why this example?" explanations, 3 fully worked examples, 2 wrong approaches each shown with its wrong output, brute force → optimal with complexity of each, a proof sketch, 2 solved variants, common mistakes with verdicts, interview follow-ups, input reading in C++ and Java.',
  L2: 'at least 3 "Note" boxes, 3 "Why this example?" explanations, 4 fully worked examples, 2+ wrong approaches each shown with its wrong output ("But this gives the wrong answer!"), brute → better → optimal with complexity of each, a proof sketch (heading), 2+ solved variants, dry run, common mistakes with verdicts, interview follow-ups, related problems, C++ and Java reference walked line by line.',
  L3: 'everything listed for L2, deeper: 4-5 worked examples incl. a tricky edge case, 3 wrong approaches, a real proof (invariant / exchange argument / induction as fits), 3 solved variants, complexity discussion incl. constants and limits, interview follow-ups.',
}
const ITEMS = [
  ['S0', 'L0', 'hello-world-in-studio', 'token-number-call'],
  ['S1', 'L0', 'variables-and-data-types', 'mobile-number-long'],
  ['S2', 'L1', 'frequency-arrays', 'kth-smallest-by-counting'],
  ['S3', 'L1', 'ladder-800', 'snack-box-packing'],
  ['S3', 'L2', 'local-setup-and-debugger', 'first-broken-entry'],
  ['S4', 'L1', 'counting-sort-and-sort-thinking', 'equal-weight-cart-pairs'],
  ['S4', 'L2', 'array-in-place-tricks', 'first-missing-positive-shelf'],
  ['S5', 'L2', 'dohraao-lists-and-stacks', 'ring-road-chai-best-stretch'],
  ['S4', 'L3', 'sliding-window-variable', 'every-letter-at-least-k'],
  ['S5', 'L3', 'intervals', 'museum-solo-guard-duty'],
].map(([stage, level, chapter, slug]) => ({ stage, level, chapter, slug, dir: `${WT}/content/launch/${stage}/${chapter}/problems/${slug}`, target: TARGET[level] }))

const SETUP = `Worktree ${WT} (branch claude/lv2-edpilot) must already exist (the coordinator created it). Work only inside it. Do NOT git commit or touch any file outside your problem folder.`
const STYLE = `Read first, fully: ${WT}/docs/learn/EDITORIAL-STYLE.md (the style and the 4-step structure every editorial follows), ${WT}/docs/content/prompts/_shared-rules.md and ${WT}/docs/content/prompts/dsa-problem.md (rules; their LENGTH numbers are outdated — use the target given below), ${WT}/docs/content/CONTENT-FORMAT.md §2h (language rules L1-L15 the validator checks, incl. markers and code blocks that must match between EN and Hinglish).`
const WC = (f) => `Count words without code blocks: python3 -c "import re,sys;t=open('${'${'}F}').read();t=re.sub(r'\`\`\`.*?\`\`\`','',t,flags=re.S);print(len(t.split()))" with F=${f}`

const LEN = { type: 'object', properties: { words_en: { type: 'number' }, words_hg: { type: 'number' }, notes: { type: 'string' } }, required: ['notes'] }
const REVIEW = { type: 'object', properties: { findings: { type: 'array', items: { type: 'object', properties: {
  severity: { type: 'string', enum: ['blocker', 'should-fix', 'nit'] }, where: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } },
  required: ['severity', 'where', 'problem', 'fix'] } }, quality: { type: 'string' }, words_en: { type: 'number' }, words_hg: { type: 'number' } },
  required: ['findings', 'quality'] }

const out = await pipeline(ITEMS,
  it => agent(`${SETUP}\nTask: rewrite the English editorial of DSA problem "${it.slug}" (${it.stage}, chapter ${it.chapter}, level ${it.level}) into a long, world-class editorial. Folder: ${it.dir}.\n${STYLE}\nThen read the problem: item.json (statement, formats, constraints, hints, approaches, visuals, related, revision_card), the current editorial.md (keep every special marker it contains exactly — e.g. [[visual:...]], [[code-tabs]], code fences that the publisher maps to the reference solutions — and keep the same top-level step headings the style requires), solutions/* (reference in 5 languages, brute, wrong-* with the bug they show), gen.py.\nTARGET: about ${it.target} words (code blocks not counted; at least ${Math.round(it.target * 0.85)}, at most ${Math.round(it.target * 1.25)}). Length must come from depth, never filler or repetition. Depth required for ${it.level}: ${DEPTH[it.level]}\nSimple English: short sentences, one idea per sentence, everyday words, Indian context like the statement, no personal stories, no links to other judges/sites, never name LeetCode/Codeforces/TUF. Code: C++ and Java as the pair, full programs where shown.\nEvery number in a worked example must be TRUE: run the reference (python3 solutions/reference.py < input) for each example input you use and copy the real output; show wrong approaches' outputs by actually running a small script (scratch files go to /tmp/claude-0/edp-${it.slug}/, never into the folder).\nWrite the result to ${it.dir}/editorial.md (overwrite). ${WC(`${it.dir}/editorial.md`)} and report it. Return words_en and short notes (what you added, anything doubtful).`,
    { label: `draft:${it.slug}`, phase: 'Draft EN', model: 'sonnet', schema: LEN }),
  (d, it) => agent(`${SETUP}\nTask: write the Hinglish editorial ${it.dir}/editorial.hg.md as a faithful Hinglish version of the NEW ${it.dir}/editorial.md (just rewritten, ${d && d.words_en} words). Read ${WT}/docs/content/CONTENT-FORMAT.md §2h (language rules L1-L15) and the Hinglish rules in ${WT}/docs/learn/EDITORIAL-STYLE.md and ${WT}/docs/content/prompts/_shared-rules.md; look at the OLD editorial.hg.md (git -C ${WT} show HEAD:content/launch/${it.stage}/${it.chapter}/problems/${it.slug}/editorial.hg.md) for the house Hinglish voice (Roman script, natural Hindi-English mix, technical terms in English).\nSame structure, same headings order, same markers, code blocks byte-identical, same examples and numbers. Length 75-160% of the English (aim ~100-105%). Overwrite editorial.hg.md. ${WC(`${it.dir}/editorial.hg.md`)}. Return words_hg and notes.`,
    { label: `hinglish:${it.slug}`, phase: 'Hinglish', model: 'sonnet', schema: LEN }).then(h => ({ d, h })),
  (dh, it) => agent(`${SETUP} You are a strict senior editor reviewing the new long editorial of DSA problem "${it.slug}" (${it.level}, target ~${it.target} words, min ${Math.round(it.target * 0.85)}). Files: ${it.dir}/editorial.md and editorial.hg.md (new), item.json, solutions/*, and the old versions via git -C ${WT} diff HEAD -- content/launch/${it.stage}/${it.chapter}/problems/${it.slug}/.\n${STYLE}\nCheck: (1) every claim and every example number is correct — rerun the reference on each example input (scratch in /tmp/claude-0/edp-rev-${it.slug}/); (2) depth required for ${it.level}: ${DEPTH[it.level]}; (3) no filler: repeated paragraphs, padded restatements, empty phrases — quote them; (4) style rules (simple English, structure, markers preserved, no outside judge names/links); (5) Hinglish faithful, same structure/markers/code, natural voice, 75-160% length; (6) word counts (count both without code). Would a strong student learn the idea deeply from this? Report concrete findings with exact location and fix; quality = one paragraph verdict.`,
    { label: `review:${it.slug}`, phase: 'Review', schema: REVIEW }).then(r => ({ ...dh, r })),
  (x, it) => {
    const must = ((x.r && x.r.findings) || []).filter(f => f.severity !== 'nit')
    return agent(`${SETUP}\nProblem "${it.slug}", folder ${it.dir}. An editor reviewed the new editorial.md and editorial.hg.md:\n${JSON.stringify(must, null, 1)}\n${must.length ? 'Fix every real finding in BOTH files (keep them in step).' : 'No required fixes.'} Then in item.json set "version" to the current value + 1 and "editorial_length" to {"form": "long", "target_words": ${it.target}} (keep key order and 2-space formatting; change nothing else).\nThen validate without running code: cd ${WT} && node scripts/content-validate.mjs content/launch/${it.stage}/${it.chapter}/problems/${it.slug} --no-run (if the script needs a different invocation for one item, read its --help/usage). Fix any error it reports that is caused by the editorials (language rules, markers, length). If an error is caused only by old gate code that does not know form "long" lengths yet, do not hack around it — report it.\n${WC(`${it.dir}/editorial.md`)}; same for editorial.hg.md. Return final words_en, words_hg and notes (validator result verbatim summary, anything left).`,
      { label: `fix:${it.slug}`, phase: 'Fix', model: 'sonnet', schema: LEN }).then(f => ({ slug: it.slug, level: it.level, target: it.target, draft: x.d, hg: x.h, quality: x.r && x.r.quality, findings: must.length, final: f }))
  })
return out