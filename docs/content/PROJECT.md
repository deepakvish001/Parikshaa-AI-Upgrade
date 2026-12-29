# A project (`parikshaa.content/project@2`)

A small real system the learner builds or mends in one timed run, in the language they choose, for points out of 100. Plan: [../learn/PROJECTS-PLAN.md](../learn/PROJECTS-PLAN.md).
A whole one, always valid: [content/projects/seat-hold](../../content/projects/seat-hold). Steps of a check: [SERVER-PROBLEM.md](SERVER-PROBLEM.md). The words follow
[COMPACT-PROBLEM.md](COMPACT-PROBLEM.md): our own story, simple English, simple Hinglish in Latin script. Never open another site's project.

**The checks see the program from outside alone**: requests, runs, files, its log. So one set of checks holds the project in every language, and a learner may build the inside as they like. Never check the name of a
table, a class or a function.

## Folder

```
content/projects/manifest.json
content/projects/<slug without prj->/item.json
        brief.en.md  brief.hi-Latn.md   readme.en.md  readme.hi-Latn.md   editorial.en.md  editorial.hi-Latn.md
        node/start/…    node/reference/…    node/wrong/<id>/…
        python/start/…  python/reference/…  python/wrong/<id>/…
```

## item.json

| Field | |
|---|---|
| `slug`, `kind`, `minutes`, `ai` | `prj-…`; `build`, `fix`, `design` or `ai`; 30 to 120, in fifteens; `allowed`, `hints` or `off`: what the helper may do |
| `summary` | One line for the card, 120 letters at most |
| `brief` | The page before a run: background, task, what it tests |
| `readme` | README.md: the whole spec. Every status and every error word a check asks for stands here |
| `{{name}}` in a text | What a language calls a thing: `languages.node.words.name`. The same names in every language, each used. Only for code (`{{main}}` is `seats.js` or `seats.py`), never for a sentence |
| `runs`, `allow_new`, `env` | As in a server problem, for all languages |
| `languages.node`, `languages.python` | `start` (`node server.js`, `python3 server.py`), `entry`, `words`, `files` (with `read_only`), `reference`, `wrong` by id. **Standard library only**, so both languages are given the same |
| `groups` | 3 to 6, their weights 100 in all. A group's weight counts when **all** its checks pass. Each has a shown check and a hidden one; 8 to 30 checks in all. A check has `id`, `hidden`, `title`, `steps`, and may have `cookies`, `env`, `files` |
| `wrong` | 4 or more real mistakes: `id`, `why`, and `fails`, **every** group it loses and no other. Each group is lost by one of them |
| `hints` | By part: a title and 1 to 4 steps, from a nudge to almost the answer. No code |
| `explain` | Exactly 3: `q` as an interviewer asks it, `a` a good answer. One asks what breaks when it grows |
| `editorial` | Two or more `##`, 120 words or more: why, not only what |
| `translations["hi-Latn"]` | `title`, `summary`, `brief`, `readme`, `hints`, `explain`, `editorial` |

## What makes a good one

- **Few files, one to change.** The server around it is finished and `read_only`. The starter runs, answers something, and gets under 40 points.
- **Time never waits.** A rule about minutes gets a clock from the server, moved by a request of the checks (`POST /clock`), as in Seat Hold. No `wait` for it: a slow judge would fail a right answer. Where an answer says **how long** (Tatkal Rush Limiter), the clock stands still until the checks move it: then the number is exact.
- **A race must show every time.** What is slow in life (the disk) is slow here by a fixed 20 ms, between the look and the change of a naive answer. Then `together` catches it each time.
- **In Python** each request has a thread: give the server `ThreadingHTTPServer` with `request_queue_size = 64`. The judge has Python 3.11: nothing newer.
- **Memory** is 192 MB, a request 5 s, the whole Submit under 20 s on the judge (Seat Hold takes 6).
- **SQLite** is in both (`node:sqlite`, `sqlite3`); a file in the project's folder outlives a `restart`. Ask it by requests, never by a query.
- `fix`: every bug is a group or a check of its own, and what worked must still work: a group of 20 points that the starter already has. The README gives complaints, never the cause. Whole ones: `canteen-wallet`, `who-can-see-my-marks`.
- `design`: `allow_new` is true and the README says so ("and may add files of your own"). It fixes requests, answers and rules, never tables or files, and the checks ask only by requests. Whole ones: `mess-booking`, `exam-seating`.
- `ai`: the model is a program of ours with fixed answers. No key, no network. It refuses a conversation that a real one would refuse. Whole one: `desk-agent`.
- A group's checks use only what the group is about: a wrong answer that loses a group by accident hides what the learner got wrong.

## To check one

```bash
npm run build
node packages/webjudge/dist/check-cli.js --unsafe-local content/projects/seat-hold          # points of every version, in each language
node packages/webjudge/dist/check-cli.js --unsafe-local --language python --only starter --verbose content/projects/seat-hold
node scripts/content-validate.mjs content/projects --unsafe-local                            # the upload's own gates, texts too
```

The reference is run three times: a check that passes only sometimes is a fault of the check. CI runs every project so (`packages/webjudge/src/project.test.ts`).
