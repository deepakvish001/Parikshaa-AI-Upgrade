# Brief for a content session: S9 to S13, their timed tests, and the practice contests

Owner (25 Dec 2026): all of it now, in many sessions at once, **finished within 2 to 3 hours**; top-notch problems; **as many
and as hard tests as possible in every one**. Lessons and long editorials come later. Your share (chapters, or slots of a
pool) and your story world are in your first message; your branch is yours alone. The coordinator joins, imports and
updates the tracker: touch only `content/launch/<stage>/<your folders>` and your own file in
`docs/content/curriculum/slots/`, no manifest, and open no pull request.

**Setup (once).** `npm ci && npm run build`.

**How to work: fast and cheap.**
- You only coordinate. Do not read the big documents or other problems: the two files below hold all a writer needs.
- One subagent (general-purpose, your own model) per 5 problems, **four at a time**, a fresh one each time; start the next as soon as one
  ends. A bigger chapter is split, and the second writer is told the ideas and stories of the first. Brief it like this,
  and no longer:
  > Write `<the problems of chapter X, n a to b | the reserved problems n a to b of pool contests-s9>`. Read
  > `docs/content/COMPACT-PROBLEM.md` (all of it, "Hard tests" too) and `docs/content/compact-example.txt`, run
  > `node scripts/content-compact.mjs card <chapter or pool>`. First plan all in a few lines each: the idea, why the obvious approach
  > fails, the level and rating, the story. Drop an idea that you recognise as an existing contest problem, or that only needs
  > the chapter's template pasted. Then write each as `/tmp/ck/<chapter or pool>/<nn>.txt` once, well, in as few turns as you can.
  > Story world: `<world>`. Stories already used: `<short list>`. Build, validate (steps 3 and 4 of the guide) all your items
  > together, read only the lines that say error or FAIL, fix, and repeat until every item says PASS. Run
  > `--mutate` on the one you trust least and add tests for a survivor that is a real bug. Then read each English and Hinglish
  > statement once as a contestant would: is anything unclear or missing? Do not commit. Reply with one line per problem:
  > n, slug, rating, idea, story.
- Every command of a writer stays under 4 minutes (validate 2 or 3 items per call): after a wait of 5 minutes its whole
  context is paid again.
- Four validators at once on four CPUs make times look slow: a time failure is tried again alone before anything is changed.
- **Ratings are honest.** A 2000 problem needs a 2000 idea, not a longer statement. If a problem comes out easier than its
  place, make the problem harder, do not raise the number. Two problems of a chapter never share their key observation.
- **Contests and tests:** a round goes from easy to hard, topics differ inside it and nothing in the statement gives the
  topic away. In a pool each problem has `chapters:` (1 to 3) and `related: auto`.
- When a chapter is done: count its levels against the card, `git add` its folder, commit (`Content <stage>: <chapter> (N
  problems)`), push. For a pool: when all your slots are there, `node scripts/content-compact.mjs slots /tmp/ck/<pool>` (only your
  own .txt files in that folder), then commit the problems and the slots file (`Content <stage>: <pool> n a to b`), push. Push at
  least every 40 minutes, finished items only.
- Never print whole files or whole validator logs. Do not re-read what a subagent reported. No second opinion agents.
- No paid AI: never use an API key you find in the environment. Nothing goes to staging or a database.

**Stops.**
1. Before each new round look at the newest `rate_limit_event` of your session (get_session for your id, then list_events with
   kinds `["rate_limit_event"]`). At `seven_day` 0.85 or `five_hour` 0.90: push what is done, start nothing new, end your turn
   and say so.
2. When your share is done: `node scripts/content-launch-dupes.mjs`, fix what it names, push, and message the coordinator (`send_message`
   to the session that created you) in at most 5 lines: counts per level, and the problems you trust least and why. Send no
   other message unless you are blocked.
