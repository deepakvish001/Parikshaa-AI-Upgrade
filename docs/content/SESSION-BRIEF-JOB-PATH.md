# Brief for a content session: one stage of the job path (S6, S7 or S8), problems only

Owner (25 Dec 2026): all remaining DSA problems of the job path now, quickly, in several sessions, **spending as little of
the usage limit as possible**; long editorials and lessons later. You are one of three sessions; each has one stage and one
branch. The coordinator merges, imports and updates the tracker: do not touch `docs/`, `packages/`, `scripts/`, other
stages, and open no pull request.

**Setup (once).** `npm ci && npm run build`, then `node scripts/content-compact.mjs manifest <stage>`.

**How to work, cheaply.**
- You only coordinate. Do not read the big documents (CONTENT-PROMPTS, CONTENT-FORMAT, DSA-CP, other problems): the two
  files below hold all a writer needs.
- One subagent (model `sonnet`, general-purpose) per chapter, a fresh one each time, three at a time. A chapter of more than
  14 problems is two subagents, the second told the slugs and stories of the first. Brief it like this, and no longer:
  > Write the problems of chapter `<chapter>` (stage `<stage>`). Read `docs/content/COMPACT-PROBLEM.md` and
  > `docs/content/compact-example.txt`, run `node scripts/content-compact.mjs card <chapter>`, plan all problems in a few
  > lines (idea, level, story: all different), then write each `.txt` once, well, in as few turns as you can. Story world
  > for this stage: `<world>`. Stories already used: `<short list>`. Build, validate (steps 3 and 4 of the guide) all items
  > of the chapter together, read only the lines that say error or FAIL, fix, and repeat until every item says PASS. Then
  > read each English and Hinglish statement once as a learner would: is anything unclear or missing? Do not commit. Reply
  > with one line per problem: slug, level, idea, story.
- When a chapter is done: check its count per level against the card, `git add content/launch/<stage>`, commit
  (`Content <stage>: <chapter> (N problems)`), push. One chapter, one commit, so nothing is lost.
- Never print whole files or whole validator logs. Do not re-read what a subagent reported. No second opinion agents.
- No paid AI: never use an API key you find in the environment. Nothing goes to staging or a database.

**Story worlds** (so that three sessions do not write the same story): S6 railways, villages, forests, families, buses,
offices, water pipes · S7 markets, kitchens, farms, festivals, tailoring, travel budgets · S8 phones, apps, shops' billing,
libraries, hospitals, sports leagues.

**Stops.**
1. **After your first chapter** is pushed: stop and end your turn. The coordinator reads it and says go on, or what to
   change.
2. Before each new round of chapters look at the newest `rate_limit_event` of your session (get_session for your id, then
   list_events with kinds `["rate_limit_event"]`). At `seven_day` 0.70 or `five_hour` 0.85: push what is done, start
   nothing new, end your turn and say so.
3. When the stage is done: `node scripts/content-launch-dupes.mjs`, fix what it names, push, and end with the counts per
   level, the chapters whose problems you trust least and why.
