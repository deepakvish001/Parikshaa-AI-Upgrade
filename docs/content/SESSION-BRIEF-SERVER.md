# Brief for a content session: Web Problems with a server (W6 to W12)

430 problems: Node.js 60 (W6), Express 100 (W7), MongoDB 80 (W8), Next.js 80 (W9), login, testing and deploy 70 (W11), full-stack bugs 40 (W12). Your lane is in the table at the end; your branch is yours alone.
**First read [SESSION-BRIEF-WEB.md](SESSION-BRIEF-WEB.md)**: "Ours only", "How to work: fast", "The problem" and "Before a problem is done" hold here word for word. This file says only what is different.

**The form:** read all of [SERVER-PROBLEM.md](SERVER-PROBLEM.md) (W6, W7, W8, W11, W12) or [NEXT-PROBLEM.md](NEXT-PROBLEM.md) (W9): every step, what is installed, the limits. Where one of them and this file differ, it wins. Why it is so: [WEB-STUDIO.md](../learn/WEB-STUDIO.md), part three.

**Four live examples**, which count in the cards; open the one nearest to yours before you write:
[web-milk-ledger-bill](../../content/launch/W6/web-node-command-line/problems/web-milk-ledger-bill) (a program) · [web-lost-and-found-desk](../../content/launch/W7/web-express-interview-rounds/problems/web-lost-and-found-desk) (Express) ·
[web-next-study-rooms](../../content/launch/W9/web-next-server-and-client/problems/web-next-study-rooms) (server and client parts) · [web-next-lending-shelf](../../content/launch/W9/web-next-forms-and-actions/problems/web-next-lending-shelf) (a handler and an action).
Leave them alone but for `placement.position`.

**Commands**, after `npm ci && npm run build`:

```
node packages/webjudge/dist/check-cli.js --unsafe-local <item folder>          seconds; which check caught what. --verbose, --only id,id
node scripts/content-validate.mjs --unsafe-local <item.json ...>               at the end, all PASS (W6, W7, W8, W11, W12)
node scripts/content-validate.mjs --no-run <item.json ...>                     W9: schema and rules; its run is check-cli
```

A W9 problem takes about a minute each time (every solution is a build): two writers at a time, `--only` while you write, and the first run alone, since it installs Next.js.

**The cards** (chapters, titles, counts, levels, `cover`) are in `docs/content/curriculum/language-tracks.json`. Each `cover` point is taught by at least one problem; small ones share a problem. A folder's manifest is there: never change it.

## When a folder can start

| Folder | Needs |
|---|---|
| W6, W7, W11 | The Node and Express judge. "Dockerfile and CI" (W11) also needs files named `Dockerfile` and `.yml`, which it refuses today: do that chapter last |
| W8 | The database too, for `seed` and `db` checks. Write and check nothing that our database refuses with an error: tell the coordinator, and go on with the next problem |
| W12 | The database, **and a page opened in the browser on the running server**, with `.jsx`: today a server problem has requests only. Until then write only bugs that a request shows, with a plain page of `.html` and `.js` |
| W9 | Nothing: write and check now. Learners get them later, on a bigger machine; nobody imports W9 before that |

## The problem

- **The learner sees the work at once.** One or two files to write; the rest given and `read_only`: the data, the store, `listen`, the seed. `server.js` listens on `process.env.PORT`. A problem on routes has a ready store; a problem on the
  store has ready routes.
- **The starter runs.** It starts, answers something, and fails for the right reason, never by a crash at the start, unless the crash is the lesson.
- **The statement is a small contract**: a table of method, address, body, status and answer, one example with its exact JSON, and every case a check holds: not found, wrong input, empty list, twice. Say each error's status and its shape. 90 to 220 words.
- **JavaScript in modules** (`import`) everywhere; `require` only where the card is about it. The judge runs no TypeScript on the server yet; W9 is TypeScript.
- **What there is:** `express` 5, `mongodb`, `zod`, `jsonwebtoken`, `cookie-parser`, and Node's own modules. Not there, so never in a statement or an editorial's code: `mongoose`, `cors`, `helmet`, `multer`, `bcrypt`, `express-session`,
  `dotenv`, `jest`, `supertest`, `nodemon`. An editorial may say in one line which package people use at work for what the learner has just built.
- **Express is version 5:** an async route that throws reaches the error handler; `req.body` is `undefined` without a parser; `req.query` cannot be set; the rest of a path is `/files/*name`, an optional part `{/:id}`. Most answers on the net are for version 4.
- **Next.js is version 16:** `proxy.ts`, not `middleware.ts`; `params`, `searchParams`, `cookies()` and `headers()` are awaited; `revalidateTag` takes a profile (`"max"`); a `@slot` needs a `default.tsx`. Tried on the judge's kit: `server-only`, `revalidate`,
  `unstable_cache` with tags, `updateTag`, `refresh`, `next/script`, `dynamic`, an imported `.svg`, `sitemap.ts` and `icon.svg` build and work. **Not there:** `"use cache"`, `cacheLife` and `cacheTag` (they need a setting we do not have; an editorial may name them in a line),
  `zod`, a database, environment variables, font files, pictures but `.svg`, `sizes` and `srcset`, routes such as `(.)photo`.
- **MongoDB:** no text search, no geo, no change streams, no replica sets, and no true `explain`. In "Indexes and explain" the learner reads **saved** `explain` results given as files, writes the function that judges them, or makes the
  index and the check reads the list of indexes. Validators, partial indexes and transactions are our own work in the database: try one small case of each before you plan the chapter. Show a slow query by the number of calls or documents, counted by a read-only helper, never by time.
- **Story worlds** of everyday India, one for each lane, so that no two lanes tell the same: they are in the table. One or two lines of story; names, places and prices that could be real; money in paise or whole rupees; times with `+05:30`.

## No made-up secrets

CI's secret scan (gitleaks) reads every branch, the autosave branches too, **and their whole history**: a made-up secret looks to it like a real one and stops the merge, and taking it out in a later commit does not help. So, in every file of an item:

- No secret, token, password or key of random letters and digits. Plain words: `put-the-key-here`, `kept-in-the-drawer`.
- No whole JWT and no hash written out, where the program can make it or a `save` step can take it from an answer. A changed token is `{{token}}` with something added; a late one comes from a read-only `clock.js`. This goes before what SERVER-PROBLEM.md says about writing a token into `headers`.
- **Before each commit**, and before you leave a file standing for the autosave: `gitleaks detect --no-git --source <item folder> --redact --no-banner` must find nothing. It is version 8.21.2, `linux_x64`, from github.com/gitleaks/gitleaks/releases; the checksum is in `.github/workflows/ci.yml`.
- Never silence it with an ignore file or a `gitleaks:allow` note. If something is in a pushed commit already, tell the coordinator: do not rewrite history on your own.

## A good check

- **It asks as a caller does**: a request, then status, header and JSON. Never how the code is built, which function it calls or what the log says word for word (a log only for what the lesson is: no password in it, one line a request).
- **5 to 8 checks**, 3 or more shown, 2 or more hidden. Each starts a new process and a new database, so put one story into one check: make, read, change, read again.
- **In W9** a check opens the browser on `path`, goes on with `open`, holds the address bar with `address`, and sends requests beside it. **`fresh: true` on every check that changes what the server keeps.** What the server drew is held by a `request` and
  `body`; an action by its form in the browser; a `loading.tsx` by coming to the page through a `<Link>`.
- **A Submit takes 8 s or less** (in W9 the build comes on top, once) on a slow server, where a check costs about 1 s before it does anything. Over that: fewer checks with more steps.
- **No real waits.** Nothing sleeps longer than 300 ms, in the learner's code or in ours. A session that ended, an old token or a minute that passed comes from the seed, or from a read-only
  `clock.js` that a check replaces through its `files`. **Another service** is a read-only file that starts a small server on a free port in the learner's own process and answers, fails or is 100 ms late as `env` says: there is no second program.
- **Hidden checks use** other data, another order, the edge (0, empty, the limit and one past it), broken JSON, a wrong type, an id of nobody, the same request twice, two at once, a restart.
- **Compare only what the statement fixes.** Not the order of fields, not an `ObjectId`, not a time of now, not the words of an error unless they are given. A list without a stated order is compared as a set.
- **At once means at once**: a race is shown with `together`, and the reference must pass it 20 times of 20, the wrong solution fail it 20 times of 20. If it is a matter of luck, widen the gap in a read-only file (a store that answers after 20 ms).
- **Safety is checked by attack**: ask for the neighbour's order, send `{"$ne": null}`, `role: "admin"`, `../`, a changed token. Then check that the honest caller is still served.
- **A Dockerfile, a CI file or `package.json`** is held by its text: few rules, each said in the statement, none on spaces, quotes, order that does not matter, or an exact patch version. Try three right files written in three ways.

## A second right solution

Write it in `/tmp` in **another shape** and run the checks: `Router` against `app`, a class against functions, `Map` against array, a pipeline against `find` and a loop, `safeParse` against `parse` with `catch`, a middleware against a line in the route, 404 from the
route against one from the error handler. If it fails, the check is wrong or the statement leaves something out.

## Wrong solutions people really send

3 or 4 for each problem, each passing most checks, one caught only by a hidden check:

- **Node:** a missing `await`; `await` in `forEach`; a letter cut between two pieces; a path from `cwd`; `exit(1)` forgotten; an `error` event nobody hears.
- **Express:** no `return` after an answer; `/:id` before `/today`; `Number(x) || 10`, which loses 0; 200 with an error inside; the error handler with three arguments; `{...old, ...req.body}`; state in a variable shared by all requests; `limit` without a top.
- **MongoDB:** the id as text; `matchedCount` taken for `modifiedCount`; two conditions on a list without `$elemMatch`; read, then write; `find` first instead of a unique index; `$match` after the `$group`; a client for each request.
- **Next.js:** `"use client"` at the top of the page; the check only in the layout or the proxy; nothing revalidated after saving; `redirect` inside `try`; one person's data in a shared cache.
- **Login:** `===` on hashes; a different answer for an unknown email; logout that only clears the cookie; `decode` for `verify`; the owner never compared; a reset link that works twice.

## Tests written by the learner (W11)

The learner writes the test file; the code under test is given. It is a `program` whose entry is the test file (`node cart-test.js`): exit 0 is green, not 0 is red. One check
runs it against the **right** code; 3 to 5 more each put a copy with **one planted bug** in its place through the check's `files`. Never read the words of the report. Every planted bug breaks a rule that the statement says; shown checks
name one or two of them, the hidden ones say only "a bug that your tests did not see". Wrong solutions: no `await`, so always green; only the easy case; a test of how it is done, red on right code written differently.

## Full-stack bugs (W12)

A small finished app of 5 to 10 files (routes, store, page), 150 to 300 lines, clean but for one or two bugs of the kind seen at work. The statement is **the report**: who, what they did, what they saw, what they expected, in their own words, and then the rules of the app in five
lines. Never the file, never the word for the fault. The checks: the report itself, what worked before still works, and the same fault with other data. No comment, name or odd style gives the place away, **and the slug and title name the report, never the bug** (a slug cannot be changed later). The editorial walks the way: what I saw, what I asked next, where it was, how to see it sooner.
Express and React from W4 to W8; no Next.js here.

## Lanes

20 lanes of 20 to 26 problems, whole chapters each. Branch from the branch you are told; push only to your own.

| Lane | Branch | Folder | Chapters (problems) | In all | Story world |
|---|---|---|---|---|---|
| 01 | `claude/web-s-01` | W6 | web-node-first-programs 5, web-node-modules 6, web-node-promises 6, web-node-files 6 | 23 | A hostel: mess, laundry, water cans |
| 02 | `claude/web-s-02` | W6 | web-node-errors 5, web-node-events-and-loop 7, web-node-buffers-and-streams 8 | 20 | A weather post and a dam in the hills |
| 03 | `claude/web-s-03` | W6, W7 | web-node-command-line 5, web-node-http-by-hand 7, web-node-workers-and-processes 5, web-express-first-routes 7 | 24 | A village library and its reading room |
| 04 | `claude/web-s-04` | W7 | web-express-params-and-query 7, web-express-bodies 7, web-express-middleware 8 | 22 | A tiffin service |
| 05 | `claude/web-s-05` | W7 | web-express-validation 8, web-express-rest-design 8, web-express-errors 7 | 23 | A district sports meet |
| 06 | `claude/web-s-06` | W7 | web-express-lists-and-pages 7, web-express-routers-and-layers 8, web-express-files 7 | 22 | A second-hand book market |
| 07 | `claude/web-s-07` | W7 | web-express-headers-and-cookies 5, web-express-caching 5, web-express-other-services 5, web-express-versions 5, web-express-interview-rounds 6 | 26 | City buses and passes |
| 08 | `claude/web-s-08` | W8 | web-mongo-first-documents 6, web-mongo-finding 8, web-mongo-updating 6 | 20 | A kirana shop |
| 09 | `claude/web-s-09` | W8 | web-mongo-arrays-and-nesting 8, web-mongo-with-express 6, web-mongo-rules 6 | 20 | A school: classes, marks, bus stops |
| 10 | `claude/web-s-10` | W8 | web-mongo-groups 7, web-mongo-joins-and-windows 7, web-mongo-together 6 | 20 | A milk cooperative |
| 11 | `claude/web-s-11` | W8 | web-mongo-modelling 7, web-mongo-indexes 8, web-mongo-fast 5 | 20 | A repair shop for phones and mixers |
| 12 | `claude/web-s-12` | W9 | web-next-first-pages 6, web-next-server-and-client 7, web-next-params 7 | 20 | A handloom fair |
| 13 | `claude/web-s-13` | W9 | web-next-server-data 7, web-next-loading-and-errors 6, web-next-route-handlers 7 | 20 | A trekking club |
| 14 | `claude/web-s-14` | W9 | web-next-forms-and-actions 8, web-next-caching 7, web-next-metadata 5 | 20 | A blood donation camp |
| 15 | `claude/web-s-15` | W9 | web-next-images-and-scripts 5, web-next-proxy-and-auth 8, web-next-interview-rounds 7 | 20 | A local news and events site |
| 16 | `claude/web-s-16` | W11 | web-auth-passwords 6, web-auth-sessions 7, web-auth-jwt 6, web-auth-roles 5 | 24 | A housing society's gate and notices |
| 17 | `claude/web-s-17` | W11 | web-auth-reset-links 5, web-auth-rate-limits 5, web-auth-csrf-and-cors 6, web-auth-common-holes 7 | 23 | A clinic's appointments |
| 18 | `claude/web-s-18` | W11 | web-tests-first 6, web-tests-of-an-api 6, web-ready-to-run 6, web-docker-and-ci 5 | 23 | A courier office |
| 19 | `claude/web-s-19` | W12 | web-bugs-following-a-request 7, web-bugs-wrong-data 7, web-bugs-lost-and-doubled 6 | 20 | A wedding caterer, a cricket ground, a coaching class |
| 20 | `claude/web-s-20` | W12 | web-bugs-who-may-see 7, web-bugs-slow-and-falling 6, web-bugs-interview-rounds 7 | 20 | A gas agency, a homestay, a temple trust's kitchen |

**Order:** 01 to 07, 12 to 15 and 16 to 18 at once; 08 to 11, 19 and 20 with the database. Lane 03 goes over two folders (W6 and W7).

W10 ("How the internet works", another session) works out HTTP, cookies, CORS, caching and rate limits as plain functions. Here they are done on a running server: do not set the same exercise again.

Left out on purpose, since the judge cannot hold them: WebSockets, GraphQL, Redis, queues of their own, ORMs, real mail, TLS, Kubernetes, text and geo search, change streams.
