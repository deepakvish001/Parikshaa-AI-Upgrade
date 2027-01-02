# Code Studio, part one: web problems (28 Dec 2026)

What was built from [CODE-STUDIO.md](CODE-STUDIO.md) sections 1, 2, 3.2, 4 and 6, and how it holds together.

## Content type and API

- **Content type** `web-problem` (`parikshaa.content/web-problem@1`): schema `docs/content/schema/web-problem.schema.json`, how to write one
  [../content/WEB-PROBLEM.md](../content/WEB-PROBLEM.md). Rules in `content-rules.ts` (`web`, `webVersions`, `webCheck`), gates in `content-gates.ts` (`web`:
  the reference passes every check, the starter and each wrong answer fail one, on the web judge), publishing in `content-publish.ts` (`web`).
- **As stored:** a `practice_problems` row, `question.kind = code`, `language = web`; `starters.web` is a `WebSetup` as JSON, each test's `input` a check
  as JSON. The reference reaches a learner only in the editorial, behind its lock; the wrong answers stay in `content_items`.
- **Submit** (`practice.ts`): the answer is `{files: {path: text}}` as JSON. The API puts the read-only files back (`submittedFiles`), then sends the judge
  every check; it stops only for time (`WEB_SUBMIT_STOP`). A hidden check comes back as its verdict alone. Run on the server is refused (422): the browser does it.
- **Drafts:** `GET` and `PUT /practice/:site/problems/:problem/draft`, table `learn_code_drafts` (migration 0124), one a learner and problem, the last save counts.
  In the learner's download, and gone when the account is erased. It takes any code problem's source, so the DSA workspace can use it later.
- **Switch:** `features.webStudio` in Learn settings, **off** until staff turn it on (console → Learn settings → Features). Row-level security holds it (the
  policy `practice_problems_web_switch`): while it is off no query in a learner's scope reads a web problem, so lists, search, home, progress and the page
  itself say nothing of one (404). The kept lists move with it at once: their stamp counts the rows the scope may read.
- **Counts:** a web problem is counted as `web` in `bySubject`, by its family, and in none of the public headline numbers ("N problems").
- **Import:** folders `W0`-`W3` of `content/launch`, each a track of its own (`web-w0` to `web-w3`, family `web` in `language-tracks.json`) with its chapters
  as modules, as ML's are. Every slug starts with `web-`: that is what puts a problem on the Web Problems page. Stage names `W0 W1 …` are taken by
  `content-import-vm.sh`. `gates: produce` needs no judge.

## The web judge

`packages/webjudge`, image `Dockerfile.webjudge`, service `webjudge` in `docker-compose.yml` (profile `webjudge`, off by default). It speaks the code
runner's protocol (`POST /run`, the same token) and takes the language `web` alone; `WebRoutedRunner` (`packages/runner/src/backend.ts`) sends it web
projects once `WEB_RUNNER_URL` is set. Real headless Chromium, so structure, behaviour, computed style, layout at several widths and hover are all judged.

**One submission:** one Chromium, a fresh browser context (own storage) for each check, killed at the end with every process of its uid. The learner's
files are served from memory at an origin that exists only there. `runWebCheck` (core, the same code as the Studio's Run) drives it with real mouse and key events.

**What a page cannot do**, and the test in `judge.test.ts` that holds it:

| The page tries to | What stops it |
|---|---|
| Read a hidden check | Checks stay in the judge's process, another uid's. Questions run in an isolated JavaScript world: the page sees no selector, call or stack of them |
| Fake a pass by patching `querySelector`, `getComputedStyle`, … | The isolated world has built-ins of its own; only the real document counts |
| Reach the network (fetch, image, socket, WebRTC, form, navigation) | A network namespace with no interface but a dead loopback; an internal Docker network; CSP; every request but the project's own refused; no name resolves |
| Reach the API or the code runner | The same namespace; the judge has an internal network of its own, with the API alone on it |
| Loop for ever, at load or on a click | Told by processor time burned while a question waits (2.5 s), browser killed, the next check starts a new one. A judge that is only slow gives no verdict: the learner is asked to try again |
| Stay alive | Process namespace and slot uid killed after each submission; no worker or service worker |
| Take the memory | 192 MB of JavaScript heap a page, 640 MB all the browser's processes make their own (`memory.ts`), 1 GB the container; a crash is that check's verdict. A page check may take 40 s, a Next.js one 45 s |
| Read a file, open a page, hold it with `alert` | CSP and an unprivileged uid; opened pages are closed; dialogs are answered |

The kernel boundary is gVisor, as for the runner; Chromium's own sandbox is off because each run is refused the namespaces it needs. What stays true: a
learner may write a page that satisfies a check without solving the problem in spirit, so hidden checks use other data, widths and keyboard.

**Measured (28 Dec 2026):** a small project with 8 checks takes 2 to 3 s and at most 175 MB (PSS) without gVisor; under gVisor (`runsc` 20260727, busy 4-CPU
machine) about 8 s, 0.7 to 0.8 s a check. On a 2-CPU VM one browser at a time (`WEB_JUDGE_SLOTS=1`) is right.

**To turn it on, on staging:** Actions → *Staging admin*, from `main`, once the API is deployed. No shell on the machine is needed (`scripts/web-judge-vm.sh`):

1. `web-judge-status`: the setting, whether it is up, its self-test, and the memory, CPU and disk left. Changes nothing.
2. `web-judge-on` with the dry run ticked: whether there is room (1.5 GB of memory and 4 GB of disk free; else it refuses).
3. `web-judge-on` with it unticked: builds the image and starts it; the API restarts for some seconds. It fails unless the judge answers the API.
4. Learn settings → Features → Web problems (`webStudio`).

Back: turn the feature off, then `web-judge-off`. The setting is kept by later deploys. By hand, or on another machine: `sudo WEB_JUDGE=on ./scripts/setup-server.sh`.

**Beside the code runner on staging's 2 CPUs:** by their limits, the runner may take both CPUs and 4 GB, the web judge one CPU and 1 GB. Memory: 5 GB for
the two, and the API and the system beside them, so a machine with 8 GB holds them and one with 4 GB does not; `web-judge-status` says what this one has. CPU is
the tight part: one web submission is about 8 s of a whole CPU, and the runner's time limits are by the clock, so a slow C++ or Python program that is
submitted at the same moment gets less of the machine and can run over its limit. Fine for a review with a few people; for a class, a machine with 4 CPUs. Never
turn it on, or judge web problems, while a content import runs.

The container checks
its sandbox and judges one page at start, and does not serve if either fails.

**Not verified here:** building the image (this session cannot reach Debian's mirror; CI's `docker` job builds it), and the whole container under Docker with `runsc`.
The judge itself, with every sandbox layer but the container's own seccomp profile, was run under `runsc do`.

## Preview

Learner ka page ek iframe me chalta hai: `sandbox="allow-scripts"`, aur kuch nahi (`allow-same-origin` kabhi nahi). Uska origin kisi ka
nahi hota (`null`).

| Kya rokna hai | Kisse rukta hai |
|---|---|
| Hamari cookie, storage, page padhna | Sandbox: frame ka origin alag hai, har koshish `SecurityError` |
| Hamari API, ya bahar koi bhi network | Preview page ki apni policy: `connect-src 'none'`, picture sirf `data:`/`blob:`, `form-action`, `frame-src`, `worker-src` sab `'none'` |
| `/studio-preview.html` ko seedha kholkar kuch chalana | Header me bhi `sandbox allow-scripts`; frame ke bina wo page kuch leta hi nahi |
| Koi aur site use frame kare | `frame-ancestors 'self'` |
| Jhoothe message | Studio sirf us frame ki window se, us load ki random id ke saath, jaane-pehchaane roop me message leta hai (`frame.ts` `readMessage`) |
| Kabhi na rukne wala code | `guard.ts`: har loop aur har function ke shuru me ek call; ek hi kaam 1.5 s se zyada ghoome to error, line number ke saath. Isse bach jaye (jaise bahut bhaari regex) to browser page ko rokne tak Studio bhi ruk sakta hai, kyunki browser frame ko usi thread par chalate hain; alag domain par preview apne process me chalega |
| Page kahin aur chala gaya ya jawab nahi deta | 3 s jawab nahi to frame hata diya jaata hai, "Start again" |

Browser ka Run sirf learner ke liye hai. Ginti sirf Submit ki hai, jo server par judge hota hai.

**Sandbox jo cheez chheen leta hai, `shim.ts` wapas deta hai:** `localStorage` (sirf us load tak), form ka `submit` event (browser sandbox me
use bheejne se pehle hi rok deta hai), `alert`/`confirm`/`prompt` (console me likhe jaate hain), console aur error Studio tak. Page ki apni
files (`style.css`, `app.js`, `pic.svg`, `./module.js`) blob banti hain (`build.ts`); project ke doosre `.html` ka link preview me hi khulta hai.

**Farak jo rahega:** `:hover` script se nahi banta, isliye hover wala check sirf Submit par. `fetch("data.json")` preview me nahi chalta
(network band hai). `img[src="a.svg"]` jaisa CSS selector preview me nahi milta, kyunki wahan src blob hai; judge par milta hai.

## The workspace: panes of tabs (29 Dec 2026)

`packages/web/src/learn/studio`. Three panes (the kit's `Panes`: they resize, close, and are tabs on a phone), each a row of tabs over what is in front.

| Part | File | What it does |
|---|---|---|
| Layout | `dock.ts` | Which tab stands in which pane, as plain data: show, put, close, swap. Kept on the device for each problem (`….tabs`); a tab whose file or feature is not there now is kept and not drawn |
| Pane | `Dock.tsx` | The row (arrow keys, Home, End, Delete; drag with a mouse), `+` (an empty tab that lists everything), `⋯` (move to another pane, close, the usual layout) |
| All tabs | `Studio.tsx` `defs` | One list: the problem's own (`useProblemSides` in `LearnWorkspace.tsx`), the tools, a tab for each file. A new tool is one entry there |
| Browser | `Preview.tsx` | Back, forward, reload and an address for the project's own pages; screen sizes |
| Solution | `solution.ts`, `Solution.tsx` | Once the editorial is open: its code laid over the starter's files, to read, to see as a page, to open in the editor. A block is the file whose starter it shares the most lines with; when that is not certain only the editorial shows. Over the 900 problems: about 95% found, none wrong |
| Saved code | `saved.ts`, `SavedCode.tsx` | Up to 10 versions a problem, on this device. A reset, a submission or a solution put in the editor keeps what was there first |
| Checklist | `Checklist.tsx` | The shown checks, ticked by a Run that passes them, and what to try by hand |
| Foot | `Stack.tsx` | What the project is written in, by its files; the menu leads to the other stages of Web Problems |

Editors, the browser and the Requests panel stay mounted behind another tab (undo, the page's state, a half-written request); every other tab is drawn when it is in front.
Run shows **Run tests** and Submit shows **Verdict** wherever the learner has put them. The solution, and its preview, are only ever what the API sends with an open editorial.

**One problem, one stack.** A problem's starter, solution, wrong answers and checks are in one stack, so the foot's menu is links and not a switch. The same problem in React, Vue, Angular or Svelte would need each of
those written and judged for each, and compilers for the last three in the browser and on the judge.

### Alag domain (abhi nahi; owner ka DNS chahiye)

Naya domain isi web build ko serve kare (bas `/studio-preview.html` chahiye). Phir teen setting:

1. `STUDIO_PREVIEW_ORIGIN=https://preview.<domain>`: site wali API aur Vercel build par (`page-headers.ts`; practice page ka `frame-src`).
2. `VITE_STUDIO_PREVIEW_ORIGIN`: wahi, web build ke waqt (iframe ka address).
3. `STUDIO_SITE_ORIGIN=https://<site>`: preview wale domain ke headers par (`frame-ancestors`).

Khaali chhodne par sab isi site par chalta hai. Galat value (origin nahi) par server ka page aur build error dete hain, chup nahi rehte.

## Part two: TypeScript and React (design, 28 Dec 2026)

A web problem's files may also end in `.ts`, `.tsx` and `.jsx`. Nothing else about a problem changes: same item, same checks, same switch. A project with
none of them never loads any of what follows.

**One compiler, one version.** TypeScript **6.0.3** (Apache 2.0), the last release that is plain JavaScript (7 is a native program and does not run in a browser), pinned as
`typescript-js` in `packages/studio-kit`. The same `compile()` runs in the Studio (a web worker) and beside the judge (a process of its own), so what builds here
builds there. It answers three things: each file as a plain ES module, the errors with file, line and column, and for each line it wrote, the line it came from.

- **JSX** becomes `react/jsx-runtime` calls. **Imports** of another file become that file's path (`./util` finds `util.ts`, `util.tsx`, `util.js`…). The only packages are `react`,
  `react-dom` and `react-dom/client`; any other name is an error that says so. A style sheet is linked in `index.html`, not imported.
- **`strict` is on.** `.ts` and `.tsx` are type-checked; `.js` and `.jsx` are read for syntax alone.
- **A syntax or import error** stops the page: there is nothing right to run. **A type error** does not stop the preview (as with every dev server), but Submit does not pass with
  one: in a TypeScript problem the types are the work. The verdict is "did not build", with the lines.

**React** is ours: 19.3.1, the production build, made once from the packages in our lock file by `packages/studio-kit/build.mjs` (rolldown) and served by us. It reaches the page as
project files do, by an import map: a blob in the preview, a file served from memory on the judge. Never the network.

**What it weighs** (gzipped, fetched only when a problem needs it, then cached for good by its hash):

| | |
|---|---|
| The compiler | 1.0 MB, once |
| Type declarations of the language and the DOM (comments taken out) | 0.13 MB, once, after the preview is already up |
| React, and its types | 67 KB and 48 KB |

On a phone the page and the editor open first; the first build waits for the compiler and says so; the type check comes after the preview. A later build takes 10 to 50 ms, a type check 0.3 to 1 s on a laptop.

**On the judge**, a submission with such files is built first: `packages/webjudge` starts `node compile-child.js` in the sandbox every browser gets (own uid, no network, no capability, seccomp),
hands it the files on standard input and takes modules or errors from its output. Then the checks run as before on what came out. About a second more a submission.

**What a hostile file could do at compile time.** The compiler reads text; it never runs it, and here it has no plugins, no `tsconfig` of the learner's, no `extends`, no file system:

| It tries to | What stops it |
|---|---|
| Spin the type checker (deep recursive types) or fill the memory | In the browser the worker is ended after 15 s; on the judge the process has 12 s of processor time, a 512 MB heap and its uid's limits, and a build that does not end is the learner's "did not build", never the judge's crash |
| Read a file of the machine (`/// <reference path>`, `import "/etc/passwd"`, `import "../../x"`) | The host given to the compiler knows the project's files and our declarations, and nothing else |
| Break out through a bug in the compiler | It finds the slot's empty uid in an empty network: the checks and the token are in the parent's process |
| Hand back something other than modules | The parent takes only the names it sent, as text, within sizes; what comes back is still a hostile page, and is treated as one |
| Pass by switching checking off (`any`, `@ts-ignore`) | It is TypeScript, so it builds. A problem that cares says so and holds it with a `source` check |

**In Studio** (`packages/web/src/learn/studio`): `compile.worker.ts` is the compiler's thread, `compile-serve.ts` what it does, `builder.ts` Studio's side of it. Nothing of them is fetched for a
project without `.ts`, `.tsx` or `.jsx`. A project is built 0.3 s after the last key, and only the newest is type-checked. While it does not build, the preview keeps the last page that did, under a strip that
says so, and Run leads to the **Problems** panel: each error with its place, a click opens the file there, and the editor underlines it (`marks.ts`). A run-time error names the learner's own line
(`ownLines`); our React is never named as a file. The judge's "did not build" shows as the same list.

## Part three: a server side for the learner's code (design, 28 Dec 2026)

Node, Express and MongoDB. Figures marked *measured* were taken on 28 Dec 2026 on a busy 4-CPU machine; "gVisor" is `runsc` 20260727. The rest is an estimate.

**Decided by the coordinator, 28 Dec 2026:** a judged Run with a limit; our own in-memory database, compared with real MongoDB in CI only (a service container of the CI job, never on our servers, never offered
to a learner); the packages below; Next.js waits for a machine. Part three has a switch of its own, off by default, and the web judge works without it.

### Why Run is on the judge

To run Express in the browser means to imitate Node: `http`, streams, `fs`, `crypto`, `process`. Run of part one imitates only a user's hand, and a comparison with the judge still found over a dozen differences, some of which
failed right answers. A ready imitation (WebContainers) needs a commercial licence and another company's servers. So Run sends the shown checks to the judge, at the rate of a DSA problem's Run, and the panel says honestly how
many are before you in the queue. The editor, types and errors stay in the browser.

### What runs where

Per submission, in fresh network, process and IPC namespaces, each part under a uid of its own, with no capability and the run's seccomp filter:

| Process | uid | Holds |
|---|---|---|
| The judge, outside the namespaces | root in gVisor | the checks, the expected answers, the token |
| The learner's program, `node server.js` | A | their files; the given packages, read-only |
| The caller: takes one request at a time from a pipe, sends it to `127.0.0.1:PORT`, pipes the raw answer back | B | the request in hand, never what is expected |
| The database, when the problem has one | C | the problem's seed |

A fresh network namespace has its loopback down: it is brought up before the uids are dropped, and there is still no way out. **Each check starts afresh**: a new process, a new database, the seed. State lives between the requests
of one check. TypeScript goes through part two's compiler first. One submission at a time, in the web judge's container.

### Checks

The format of part one (`title`, `steps`, `hidden`, `say`) with new steps:

| Step | |
|---|---|
| `{"do": "request", "method": "POST", "path": "/orders", "headers": {…}, "json": {…}, "save": {"id": "$.id"}}` | or `form`, or a raw `body`. What is saved is used later as `{{id}}`. With `"cookies": true` on the check, cookies are kept |
| `{"do": "together", "requests": [{…}, {…}]}` | Several at once: a seat booked twice, a lost update |
| `{"do": "restart"}` | The program stops and starts: what is in the database stays |
| `{"expect": "status", "is": 201}` | |
| `{"expect": "header", "name": "location", "is": "/orders/{{id}}"}` | or `has`, `absent` |
| `{"expect": "json", "at": "$.items[0].name", "is": "chai"}` | or `has`, `count`, `type`, `absent` |
| `{"expect": "body", "has": "…"}`, `{"expect": "log", "lacks": "secret"}`, `{"expect": "running"}` | |
| `{"expect": "db", "in": "orders", "find": {"n": 2}, "count": 1}` | Asked of the database. Never by the order of fields, nor by an `ObjectId`'s value |
| `{"do": "run", "args": […], "stdin": "…"}` with `output`, `exit`, `file` | For Node problems without a server |

The learner sees each request, the answer it got, and their own logs. The Requests panel sends up to ten of their own the same way, in one start of the server, under the same limit.

In the Studio (`packages/web/src/learn/studio/Requests.tsx`, `judged-run.ts`, a chunk of their own): the panel stands where a page has its preview, Run and Send say how many are before them in the queue, and a program has arguments and input in
place of requests. A Next.js site has no Run, and says so there. Under each check stands the database as it was when the check ended.

### MongoDB

| | Real `mongod` | FerretDB 1.24 on SQLite | Ours, in memory, on mingo 7 (MIT) |
|---|---|---|---|
| Start and memory | Not measured (its download is closed to the session that wrote this) | *measured* 0.07 s, 29 MB; gVisor 0.38 s, 63 MB | that of a small Node program |
| Queries, updates | yes | yes *(measured)* | yes *(measured)* |
| `$lookup`, `$avg`, `$facet`, `arrayFilters` | yes | **no** *(measured)* | yes *(measured)*, window functions too |
| Unique index, validators, transactions | yes (transactions need a replica set) | index only *(measured)* | ours to write |
| Text search, geo, change streams, a true `explain`, replica sets, sharding | yes | no | no: reading and choice questions |
| Licence | SSPL | Apache 2.0 | MIT and our own |

Chosen: ours, which the official driver talks to as to any server. Its danger is being nearly right, so whatever it lacks is a clear error and never a silent wrong answer, and CI runs every reference against real MongoDB as well and
compares. If that keeps finding faults, the plan stops there and goes back to the coordinator.

**As built (28 Dec 2026):** [`packages/mongo-lite`](../../packages/mongo-lite/README.md), which also says what it has, what it lacks and how it is held to the real server. Not on mingo: against real MongoDB 9.0.9 its dates were
silently wrong (a day cut in Asia/Kolkata, ISO weeks), and it compares lists by sorting them. The engine is our own, with `bson` alone under it. *Measured:* ready in under 0.1 s, 52 MB. `mongoose` 9 gives the same as on
the real server in all 51 steps tried, so it can be given to learners.

### Packages

Pinned in the lock file, in the image, read-only: `express` 5.3, `mongodb` 8, `zod`, `jsonwebtoken`, `cookie-parser`. `mongoose` only once it is proven on our server. Passwords by Node's own `scrypt`. No `npm install`; another name is an
error that says so.

### Time and memory

*Measured:* Express is up in 0.13 s with 56 MB; under gVisor 0.55 s with 137 MB. *Estimate*, one CPU under gVisor: 0.7 to 1 s a check, 6 to 8 s for a Submit of 8 checks, 3 s for a Run of 3. So some 8 Submits or 20 Runs a minute, shared
with the web judge's queue: a class of 60 that presses Run together waits for minutes, and only more CPUs help. Limits: 10 s and 256 MB a program, 64 processes, 1 MB of an answer or a log, 60 s a submission.

### What a hostile program could try

| It tries to | What stops it |
|---|---|
| Read a hidden check or an expected answer | Neither enters the sandbox: it sees each request as it comes, and nothing of what is wanted |
| Pass by what it prints or how it exits | Only what the judge itself reads of the answers counts |
| Stop, trace or stand in for the caller or the database | Other uids, no capability; the database has its port before the program starts |
| Reach the net, our API, another learner | No interface but the namespace's own loopback; one at a time; every process of its uids is killed after it |
| Answer from a table | For requests it has seen it can: hidden checks use other data in another order |
| Fork, fill the memory or the disk, never answer, answer without end | Limits on each |
| Break Node or the kernel | gVisor |

### Next.js

The form and the writers' runner: [NEXT-PROBLEM.md](../content/NEXT-PROBLEM.md). One submission is one `next build`, one `next start` and one Chromium, in the sandbox of a server problem
(`server/sandbox.ts`) with more room; the browser is in a second one, without a network, and the judge hands its requests over to the site.

**What one submission costs.** *Measured*, 28 Dec 2026, on the two example problems (7 and 8 checks, Next.js 16.5.3), whole and through the judge's own sandbox; one processor of a 2.1 GHz Xeon,
gVisor `runsc` 20260727 (systrap). Two runs or more of each; under load is four judges at once, a processor each.

| | Processor and clock | |
|---|---|---|
| Without gVisor | 6 s | build 3.5, checks 2 |
| **Under gVisor, 7 checks, none `fresh`** | **12 s alone, 13 s under load** | build about 6, checks 5.5 (the first 2.7 with the starts of server and browser, then 0.65 each; 0.02 for one of requests alone) |
| Under gVisor, 8 checks, 4 `fresh` | 18 s | a fresh start is about a second |
| Does not build: compiler's error, type error | 5.5 s, 7 s | |
| Memory, all processes together | 0.7 to 0.8 GB at the peak | the learner's processes are stopped at 1.1 GB; a container should have 2 GB |
| Disk | 0.55 GB for Next.js and its packages, about 0.3 GB for Chromium; 25 MB a submission, in memory, gone after it | |

**What made it cheaper** (it was 16 s for the build alone, by the first measurement in this section):

| Tried | Result |
|---|---|
| The framework's part of the compiler's cache, made once from a project of ours (`next-kit/warm`), read-only; each submission has a copy | **Kept**: 3 s less. No learner's bytes reach it |
| Not writing that cache back at the end of a build (`TURBO_ENGINE_READ_ONLY`, a switch Next.js does not document) | **Kept**: about 2 s less. Without it all works, only slower |
| TypeScript 7, the native compiler, which Next.js 16.5 takes | **Kept**: the check alone 0.3 s in place of 2.3 (without gVisor) |
| `fresh` checks last | **Kept**: a start or two less |
| One container a processor, in place of one with all of them | **Kept**: 13 s each in place of 21. gVisor wastes a third when one sandbox spans four processors |
| One worker for the build | **Kept**, for memory |
| Development mode, no build | No: the first page alone took 6.7 s under gVisor, each further one is compiled too, and it behaves differently (effects run twice, nothing is drawn at build time), so it would judge another program |
| Node's own compile cache | No gain |
| A builder kept warm between learners | Not tried: it would put their code side by side |

**The 81 problems of W9 on the judge** (28 Dec 2026, evening; one CPU each, three at a time): every right answer passed 3 times of 3 and every wrong one was caught. They cost more than the two examples above. A right answer takes
15 s as a rule and 17 s on average, one in ten 24 s or more, the longest 29 s; a wrong one 23 s on average, since a check that fails waits 3 s for what never comes. The peak is 0.7 to 0.9 GB, and 1 GB with `cache_components`.

**The machine.** Sized by those 81, not by the examples. Waiting times are a simulation of random arrivals, two right answers to three wrong ones: 21 s on average (five problems were made lighter after it, so it is a little on the safe side). "Judges" are containers with one processor each. One processor is left to the system.

| Submissions a minute | Judges | Machine | Wait before it starts: average, worst 5% | Verdict in: usual, worst 5% |
|---|---|---|---|---|
| 1 | 1 | 2 vCPU, 4 GB | 7 s, over 34 s | 23 s, 58 s |
| **5** | **3** | **4 vCPU, 8 GB or more** | 3 s, over 18 s | 22 s, 45 s |
| 10 | 5 | 6 to 8 vCPU, 16 GB | 3 s, over 15 s | 22 s, 44 s |
| 20 | 10 | 12 vCPU, 24 GB or more | 1 s, over 6 s | 20 s, 39 s |

A class that presses Submit together is another matter: 30 at once wait up to 10 minutes with one judge, 3.5 with three, 1 with ten.

**Recommended: a machine of its own with 4 vCPU and 16 GB, three judges.** It carries 5 a minute; near 8 the queue no longer empties. At Hostinger, where staging is, that is KVM 4: about ₹1,100 a month at first and ₹2,400 at renewal
(8 vCPU: ₹2,200, then ₹4,400), by [Zoutons, December 2026](https://zoutons.com/news/hostinger-renewal-price-december-2026); on AWS in Mumbai a `c7i.xlarge` is about $130 a month if it is always on
($0.1785 an hour, by [DoiT](https://www.doit.com/compute/spot/ap-south-1/c7i.xlarge)). Neither price was read from the provider's own page: look there before buying. Not on staging's 2 vCPU: one submission would hold half of it for some 20 s, and the code
runner's time limits are by the clock. A VPS shares its processors with strangers, so time it once there (`check-cli --sandbox`, in the container) before a class uses it.

**The judge for learners** is built and **off**: `Dockerfile.nextjudge`, `docker-compose.nextjudge.yml` (three judges, a processor each), `packages/webjudge/src/next-main.ts`. No script, deploy or
profile starts it, and the API sends Next.js projects nowhere until `NEXT_RUNNER_URLS` is set ("No Next.js judge is configured"); the web judge refuses them. To turn it on, once there is a machine: install gVisor there as
`setup-server.sh` does (a release that prints `NoNewPrivs` in `/proc/self/status`: 20261228 does, 20260727 does not, and the self-test then refuses to start), start the compose file on the machine's **private** address, give the API
`NEXT_RUNNER_URLS` and `NEXT_RUNNER_TOKEN`. Each judge builds and clicks through a site of its own before it serves.

It adds to a server problem's sandbox: a browser in namespaces and a uid of its own; our kit read-only, a submission's copy of the cache thrown away with it. A hostile project's code runs at build time as well as at run time, and
`next-sandbox.test.ts` (`scripts/nextjudge-gvisor.sh`, in CI too) tries both: it finds no token, expected answer or network, can write to nothing of ours and leaves no process; an endless or hungry build, a server that ends itself, hangs
or answers without end each get a verdict, and the next check gets a server that works.

**Not verified:** the image itself (this session cannot build it; CI's `docker` job does) and the compose file under Docker with `runsc`; the judge was run whole under `runsc do`. Studio's side (editor, preview, types) for Next.js is not built, and learners' submissions
have not been tried end to end through the API.

**Not measured:** any other machine or processor, gVisor's KVM platform (it wants a bare-metal machine or nested virtualisation, and may be faster), a problem at the limits of size.

### Order

1. The proof first (the caller reaches the server in there, under gVisor, against hostile programs), then the run and its checks: Node and Express problems.
2. The judged Run, the panel, four example problems, the brief.
3. The database, its comparison in CI, `db` checks: MongoDB problems.

### As built: steps 1 and 3 on the judge, and the API (28 Dec 2026)

What the learner writes: [../content/SERVER-PROBLEM.md](../content/SERVER-PROBLEM.md). The form is `packages/core/src/server-project.ts` and `server-checks.ts`; the run is `packages/webjudge/src/server`.

- **One sandbox a submission** (`sandbox.ts`), four namespaces: network, processes, IPC, mounts. Every process joins it, each with a session of its own; every program has also a process and an IPC namespace of its own
  inside, so ending its first process ends all it started. `/tmp` is a disk of 64 MB in memory that goes with the submission; `/proc` shows only what is in there.
- **Uids:** the slot's for the program, +1000 for the caller, +2000 for the database. The judge tells the caller what to send, one line at a time, and asks the database by a pipe of its own.
- **Limits:** 192 MB that the program and all its children make their own, 128 MB of heap a process (Node's own program, some 110 MB, is one copy in memory and is not counted; looked at ten times a second, so a burst may pass it for a moment; read as the learner's uid by a helper outside its namespaces, for the container may not read another uid's memory map), 320 MB for the database, 64 processes, 10 s of processor time, 10 s to start, 5 s a request, 25 s a check,
  60 s a submission, 1 MB of an answer or a log, 16 MB a file.
- **Ports** are not the usual ones (3000, 27017), so an answer that writes its own in place of `process.env.PORT` fails, and is told which port it listens on.
- **`packages/webjudge/src/server/stage.ts`** has the other stage, without any sandbox, for whoever writes a problem.

**Measured** under gVisor 20261228 on 4 CPUs: 0.4 s to make the sandbox, about 0.7 s an Express check, 6.5 s a Submit of 9 checks (one with a restart), 0.3 s a run of a small program, 2 s a check with a database and a restart.
Held to one CPU, as the container is, on a busy machine: 6.9 s that Submit, 2.0 s one of 6 runs.

**The API** (`practice.ts`): Submit as for any web problem. `POST …/run` does the shown checks on the judge; with `input` it does the learner's own requests, up to 10 in one start
(`{"cookies": true, "steps": [{"do": "request", "path": "/"}]}`). A result's `stdout` is JSON: `message`, `step`, `seen` (each request with its answer, or each run with its output) `log`, and for a problem with a database `db`: what it
held at the end, `{"orders": {"count": 3, "docs": […]}}`, at most 20 documents of a collection and 30 KB in all. A hidden check gives its verdict alone.
`GET …/queue` says how many are before one sent now. Web projects wait in a queue of their own, so they never hold the code runner's slots.

**To turn it on, on staging:** Actions → *Staging admin*, from `main`: `web-judge-status`, then `web-judge-servers-on` with the dry run ticked (the web judge must be on, and 1 GB of memory free: its container grows from 1 to
1.5 GB, for a submission with a page, a server and a database was measured at 577 MB, and a hostile one may add 400), then unticked. It says on only when the judge does (`servers` in its `/health`), after it has tried a server and one
with a database. Back: `web-judge-servers-off`. Later deploys keep it.

**Switch:** `JUDGE_SERVERS=on` in the judge's container (`sudo WEB_JUDGE_SERVERS=on ./scripts/setup-server.sh`), off unless set. The judge tries one small server at start; if that fails it says so in its log, refuses servers (503) and judges
pages as before. `webStudio` in Learn settings opens both kinds to learners: do not import W6 and later before this switch is on, or their Submit says the judge is not there.

**Hostile tests:** `scripts/webjudge-gvisor.sh` (needs `runsc`), 26 of them, for each row of the table above; a step of CI. What they found and what was done: a fork bomb took 54 s to kill one process at a time (now one kill of a
namespace); a child left stopped brought the kernel's SIGHUP on the judge itself (now no process shares its session); shared memory outlived a check (now its own IPC each time); U+2028 in an answer broke a line-by-line pipe.

**Python (29 Dec 2026, for projects: [../content/PROJECT.md](../content/PROJECT.md)):** `start` may be `python3 server.py`. The same sandbox, uids and limits; the standard library alone; its own hostile tests (`sandbox-python.test.ts`). A web
problem stays in Node. The judge tries one Python server with SQLite at its start, too.

**Not done:** TypeScript in a server problem; the image under Docker with `runsc` (no Docker where this was written); a true load of many learners.
