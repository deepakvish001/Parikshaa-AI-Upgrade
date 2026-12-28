# A problem with a server side (`parikshaa.content/web-problem@1` with `setup.runs`)

The learner writes Node: an HTTP server (plain `node:http` or Express) or a program that runs in the terminal. It is a **web problem** whose setup says what it runs. The item, folder, words, hints,
editorials, wrong solutions and translations are as in [WEB-PROBLEM.md](WEB-PROBLEM.md); this page says only what differs. **From 28 Dec 2026 this form only grows: nothing here changes its meaning.**

Two whole items, always valid, show every step but `db` (for which see "With a database"):
[web-milk-ledger-bill](../../content/launch/W6/web-node-command-line/problems/web-milk-ledger-bill) (a program: `run`, `output`, `exit`, `file`) and
[web-lost-and-found-desk](../../content/launch/W7/web-express-interview-rounds/problems/web-lost-and-found-desk) (Express: `request`, `together`, `restart`, cookies, `log`).

## Setup

```json
"setup": {
  "runs": "server",
  "entry": "server.js",
  "start": "node server.js",
  "packages": ["express", "zod"],
  "env": {"JWT_SECRET": "kept-in-the-drawer"},
  "seed": {"orders": [{"_id": {"$oid": "665f00000000000000000001"}, "n": 2, "item": "chai"}]},
  "allow_new": false,
  "files": [{"path": "server.js", "content": {"$file": "start/server.js"}}]
}
```

| Field | |
|---|---|
| `runs` | `"server"`: it listens, and is sent requests. `"program"`: it is run to its end by each `run` step |
| `entry` | The `.js` file that is started. The learner cannot delete or rename it |
| `start` | The whole command: `node`, Node's own options if any (`--name` or `--name=value`), then the entry, then fixed words if any |
| `packages` | What may be imported beside Node itself, `[]` for nothing: `express` 5.3.0, `zod` 4.6.7, `jsonwebtoken` 9.0.3, `cookie-parser` 1.4.7, `mongodb` 8.0.0. Name them in the statement: any other import is an error that says so. No `npm install` |
| `env` | Optional. Names in capitals. `PORT`, `MONGO_URL`, `PATH`, `HOME`, `TZ` (UTC) are the judge's. `NODE_ENV` is not set unless you set it |
| `seed` | Optional: with it the problem has a MongoDB database, its address in `process.env.MONGO_URL`, holding these documents when a check starts. Extended JSON, by collection. Needs `mongodb` in `packages`. See "With a database" |
| `files` | At most 24, 60 KB each, 180 KB together, up to three folders deep (`src/routes/orders.js`). `.js .json .txt .html .css .svg .csv .md .yml`, and `Dockerfile`, `.dockerignore`, `.gitignore`, `.env.example`, `README.md`, `.github/workflows/ci.yml`. A name that starts with a dot is its `path` alone: its `$file` on disk has another name (`start/dockerignore.txt`), since a bundle refuses dot names. **No TypeScript yet, and no JSX.** `import` and `require` both work; no `package.json` is needed |

**A server listens on `process.env.PORT`** (the judge gives another port than 3000, and the database another than 27017): write that line in the starter and say it in the statement. It has 10 seconds to begin. A request has 5 seconds, a program 10.

The project's folder is the current folder, and the program may write there. It may start other Node processes (`fork`, `cluster`) and worker threads: two processes or four threads beside it fit in its
192 MB, a process of ours counted without Node itself. There is no internet, and no other server than the learner's own (and the database).

## A check

```json
{"id": "claim-once", "hidden": false, "title": {"en": "…", "hg": "…"}, "cookies": true, "steps": […]}
```

**Every check starts afresh**: a new folder, a new start, the seed again. Between the steps of one check everything stays. The first step that fails ends it. There is no `width` or `height`.

| Field | |
|---|---|
| `cookies` | `true`: cookies are kept from request to request, as a browser does. Otherwise none is sent but what you write in `headers` |
| `env` | Added to the setup's, or in place of one, for this check |
| `files` | `{"ledger.txt": "…"}`: put into the folder before the start, over the learner's own. **Other data for a hidden check** |
| `seed` | In place of the setup's seed, whole. Only where the setup has one |

### Steps for a server

| Step | |
|---|---|
| `{"do": "request", "path": "/orders"}` | `method` is `GET` unless given (`POST PUT PATCH DELETE HEAD OPTIONS`). `headers`: `{"authorization": "Bearer {{token}}"}`. Redirects are not followed |
| … `"json": {"n": 2}` | or `"form": {"pin": "4417"}`, or `"body": "raw text"`. `json` and `form` set the content type; with `body` you write it in `headers` yourself (a broken JSON, a CSV) |
| … `"save": {"id": "$.id"}` | From the answer: a place in its JSON, `"header:location"`, `"cookie:sid"` (that cookie's value alone), or `"body"`. If it is not there, the step fails |
| `{"do": "together", "requests": [{…}, {…}]}` | 2 to 20 requests at the same moment, each as above without `do` |
| `{"do": "restart"}` | The program gets SIGTERM and 3 seconds to end, then starts again. Files and database stay, memory does not |
| `{"do": "wait", "ms": 300}` | At most 2000. Rarely right: prefer a check that needs no waiting |

**`{{id}}`** in any text of a later step is what was saved. A text that is `"{{id}}"` alone becomes the value itself, so a number stays a number. A name that nothing saved is an error.

| Expectation | |
|---|---|
| `{"expect": "status", "is": 201}` | or `"oneOf": [400, 422]`, or `"not": 500` |
| `{"expect": "header", "name": "location", "is": "/orders/{{id}}"}` | or `"oneOf": ["…", "…"]`, `has`, `lacks` (any case), `"absent": true` |
| `{"expect": "json", "at": "$.items[0].name", "is": "chai"}` | See below. `at` is the whole body unless given |
| `{"expect": "body", "has": "…"}` | The body as text: `is`, `has`, `lacks`, and `"times": 2` with `has`. For `is`, `\r\n` counts as `\n`, and spaces at line ends and empty lines at the end never count |
| `{"expect": "log", "lacks": "4417"}` | All the program has written since the check began, `console.log` and errors: `has`, `lacks`, `times`. Waits up to a second for it |
| `{"expect": "running"}` | The server has not stopped |
| `{"expect": "file", …}` | As for a program, below |
| `{"expect": "db", "in": "orders", "find": {"n": 2}, "count": 1}` | The documents a filter finds: `count`, `min`, `max`; `"has": {…}`: one of them holds these fields; `"lacks": "password"` or `{…}`: none does. Never compare an `_id` you did not save or seed; a saved one is asked as `"find": {"_id": {"$oid": "{{id}}"}}` |
| `{"expect": "source", "file": "server.js", "lacks": "eval("}` | A file's own text without comments; only for a rule no request can show |

They speak of the last request. **After a `together`** each holds for **every** answer; `"of": 0` picks one by its place; and `{"expect": "status", "is": 201, "times": 1}` says how many of them got it.

**`json`**, all exact (`"2"` is not `2`), the order of an object's fields never matters:

| | |
|---|---|
| `at` | `$`, `$.a.b`, `$.list[0]`, `$.list[-1]` (the last), `$["odd name"]`, and `$.list[*].name`: the list of all the names |
| `is`, `not` | The whole value. With `"anyOrder": true` a list's order does not matter |
| `has`, `lacks` | In a list: an element (of an object, some fields are enough); given a list, each of its elements. In an object: these fields, or `"password"`: a field of that name. In a text: a piece of it |
| `"fields": ["id", "name"]` | An object has these fields and no other |
| `count` | How long a list is |
| `type` | `string number integer boolean array object null` |
| `min`, `max` | Of a number |
| `"absent": true` | Nothing is there. `null` is something |

### Pages of the server, in a browser

A server's check may also **open its pages** in Chromium, with every step of a [web problem](WEB-PROBLEM.md) (`click`, `type`, `press`, `count`, `text`, `texts`, `visible`, `attr`, `style`, `a11y`, `noErrors`, `stays`…),
in any order with `request`, `restart` and `db` on the same running server:

```json
{"id": "add-in-page", "hidden": false, "title": {"en": "…", "hg": "…"}, "steps": [
  {"do": "open", "path": "/"},
  {"do": "type", "on": {"label": "Item"}, "text": "poha"}, {"do": "click", "on": {"role": "button", "name": "Add"}},
  {"expect": "texts", "on": {"css": "li"}, "are": ["chai", "poha"]},
  {"do": "request", "path": "/api/orders"}, {"expect": "json", "count": 2}]}
```

| | |
|---|---|
| `path`, `width`, `height` of the check | Where the browser opens at the first step that needs it (`/` unless given), and its screen |
| `{"do": "open", "path": "/orders/{{id}}"}`, `{"do": "back"}` | As typed into the address bar; the Back button |
| `{"expect": "address", "is": "/orders"}` | Path and query in the address bar; or `has` |
| `{"expect": "scripts", "lacks": "sk_"}` | All the scripts the page was sent; or `has` |

The page's `fetch`, forms, links and redirects reach the learner's server and nothing else. An expectation waits up to 2 seconds. The browser has cookies of its own, apart from the requests' (`"cookies": true`). Files are
text: a picture is an `.svg`. The scripts are plain JavaScript, served by the learner's server: no JSX is built. A check with a page costs one to two seconds more, so give a problem few of them.

### Steps for a program

| Step | |
|---|---|
| `{"do": "run", "args": ["ledger.txt", "--out", "bill.json"], "stdin": "…"}` | Runs `start` with these words after it, to its end. May come several times in a check: files stay |
| `{"expect": "output", "is": "Days: 3\nLitres: 6"}` | What the last run wrote: `is`, `has`, `lacks`, `times`. `"from": "stderr"` for errors, else standard output. Spaces at line ends and empty lines at the end never count |
| `{"expect": "exit", "is": 0}` | or `not` |
| `{"expect": "file", "path": "bill.json", "at": "$.days", "is": 3}` | A file as it is now. With `at` it is read as JSON and all of the `json` table holds; without, `is`, `has`, `lacks`, `times`. Or `"absent": true` |

Any step may have `"say": {"en": "…", "hg": "…"}`, shown when it fails in place of the made sentence ("POST /items status: expected 201, got 200"). The learner also sees each request with its answer and their own log.

## With a database

The database is ours ([mongo-lite](../../packages/mongo-lite/README.md)), and the official driver talks to it as to any server. A `seed` is what makes a problem have one.

- The program connects with `new MongoClient(process.env.MONGO_URL)` and uses `client.db()`, **without a name**: the address holds it. Give that line in the starter.
- A collection of the seed is a list of documents, or `{"docs": […], "indexes": [{"key": {"no": 1}, "unique": true}], "validator": {…}}`.
- `_id` and dates as extended JSON: `{"$oid": "65a000000000000000000001"}`, `{"$date": "2026-01-02T00:00:00Z"}`, in the seed, in `find` and in `has` alike.
- A `restart` keeps what is in it; the next check starts from the seed again. A hidden check brings other documents with its own `seed`.
- What it does not have it refuses in words, never with a wrong answer. Tell the session of mongo-lite if a reference meets one.

## Good checks

- **Say in the statement every path, status, header, field and message a check looks at.** For an error whose words are the learner's own, check `"at": "$.error", "type": "string"`.
- Two right answers written in different ways must both pass: `PUT` that answers 200 with the thing or 204 is `oneOf`, unless the statement decided.
- Hidden checks send **other data in another order**, so an answer from a table fails: other `json`, `files`, `env` or `seed`.
- A race needs a wait between looking and writing to show. Give a read-only `store.js` whose functions wait 30 ms, as the example does: then the wrong solution fails every time.
- After a bad request, send a good one or `{"expect": "running"}`: a crash must not pass.
- For a secret: `{"expect": "json", "lacks": "password"}` and `{"expect": "log", "lacks": "…"}`.
- For an expired or forged token, make it once with the `env` secret and write it in `headers`: nothing depends on today's date.
- A check costs about a second on the server, a `restart` another half. Keep a problem to 5 to 9 checks, `wait` to none.
- Never check the time an answer took, a random value, or a stack trace's words.

## Validate

```
npm ci && npm run build
node packages/webjudge/dist/check-cli.js --unsafe-local <item folder>
node scripts/content-validate.mjs --unsafe-local <item.json ...>
```

`check-cli` takes seconds and says which check caught which wrong solution. `--verbose` shows every request, answer and log; `--only id,id` does some checks. **`--unsafe-local` runs the programs on this machine as
you, with no sandbox**: only our own code, only in a disposable session. At the end every item must say PASS in `content-validate`.
