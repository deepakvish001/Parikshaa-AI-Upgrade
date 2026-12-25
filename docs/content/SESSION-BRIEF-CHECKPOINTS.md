# Brief for a content session: the reserved problems of the stages' timed tests

Owner (25 Dec 2026): the job path's stage tests too, quickly, **spending as little of the usage limit as possible**. 164
problems in two sessions: **A** has S0, S1, S2, S3, S4 (96), **B** has S5, S6, S7, S8 (68). Each has its own branch. The
coordinator builds the test screen, merges, imports and updates the tracker: touch only `content/launch/<your stages>`,
and open no pull request.

**What these problems are.** A learner meets them only inside a timed test at the end of a stage (a first try, and a
retake with other problems): never in Practice. So each must be new, clear on the first read, and need nothing taught
after its stage. The two sets of a test are equally hard. Slots, levels and ratings: `docs/content/curriculum/checkpoints.json`.

**Setup (once).** `npm ci && npm run build`.

**How to work, cheaply.**
- You only coordinate. Do not read the big documents (CONTENT-PROMPTS, CONTENT-FORMAT, DSA-CP, other problems).
- One subagent (model `sonnet`, general-purpose) per 10 to 12 slots of one stage, two or three at a time. Brief it like
  this, and no longer:
  > Write the reserved problems n `<from>` to `<to>` of stage `<stage>`. Read `docs/content/COMPACT-PROBLEM.md` and
  > `docs/content/compact-example.txt`, run `node scripts/content-compact.mjs card checkpoints-<s6>`. Plan all in a few lines
  > (slot, idea, story: all different, over many chapters of the stage), then write each as
  > `/tmp/ck/checkpoints-<s6>/<nn>.txt` once, well, in as few turns as you can: `n:` is the slot's number, `level:` the
  > slot's level, `related:` 2 to 4 practice problems of the chapters it tests (a wrong answer sends the learner there).
  > Use only what the stage and those before it teach. Story world: `<world>`. Stories already used: `<short list>`.
  > Build, validate (steps 3 and 4 of the guide) all your items together, read only the lines that say error or FAIL, fix,
  > and repeat until every item says PASS. Then read each English and Hinglish statement once as a learner would: is
  > anything unclear or missing? Do not commit. Reply with one line per problem: n, slug, idea, story.
- When all of a stage's slots are there: `node scripts/content-compact.mjs checkpoints <S6> /tmp/ck/checkpoints-<s6>` writes
  the tests into the stage's manifest. Then `node scripts/content-validate.mjs --no-run content/launch/<S6>`,
  `git add content/launch/<S6>`, commit (`Content <S6>: timed tests (N problems)`), push. One stage, one commit.
- S0 and S1 are for people in their first weeks: the shortest statements, small numbers, one idea. S0 has no arrays and no
  loops to write; its input is read in the starter already.
- Never print whole files or whole validator logs. Do not re-read what a subagent reported. No second opinion agents.
- No paid AI: never use an API key you find in the environment. Nothing goes to staging or a database.

**Story worlds**: A school, games, shops, weather, sports, music · B space, sea, zoo, post, cinema, factory.

**Stops.**
1. **After your first stage** is pushed: go on, but message the coordinator (`send_message` to the session that created you)
   with its commit, so that it can read the problems meanwhile.
2. Before each new round look at the newest `rate_limit_event` of your session (get_session for your id, then list_events
   with kinds `["rate_limit_event"]`). At `seven_day` 0.80 or `five_hour` 0.85: push what is done, start nothing new, end
   your turn and say so.
3. When all is done: `node scripts/content-launch-dupes.mjs`, fix what it names, push, and message the coordinator with the
   counts per level and the problems you trust least and why.
