# A Next.js problem (a `web-problem` that runs `next`)

A Next.js problem is a web problem whose setup says `"runs": "next"`. The learner's files are laid over a small project of ours, built once with
`next build`, and served by `next start`. The checks then open its pages in Chromium and send it requests. The item, its texts, the levels, the
hints and the "good checks" rules are those of [WEB-PROBLEM.md](WEB-PROBLEM.md); this page says only what is different.

Two whole examples to copy: [web-next-study-rooms](../../content/launch/W9/web-next-server-and-client/problems/web-next-study-rooms/item.json) (a server and a client part) and
[web-next-lending-shelf](../../content/launch/W9/web-next-forms-and-actions/problems/web-next-lending-shelf/item.json) (a route handler and a form action).

Learners cannot submit these yet: they need a bigger machine ([WEB-STUDIO.md](../learn/WEB-STUDIO.md)). Write and check them; do not import them.

## The project

- **Next.js 16.5.3**, App Router, Turbopack. **React 19.3.1**, **TypeScript 7.1.2** (its native compiler), `strict`. **zod 4.6.7**. Nothing else can be imported: no Tailwind, no icon set.
- `.ts`/`.tsx` or `.js`/`.jsx`. `@/` is the project's folder: `import { getRooms } from "@/lib/rooms"`.
- **No network** at build or at run time: no `next/font/google`, no `fetch` to another address, no picture from the net. Fonts are the system's.
- **Not here:** `next/font/local` (a problem's files are text, and the kit has no font file), and resizing by `next/image`: it draws the picture as it is, without `srcset` or `sizes`.
- Production behaviour: `StrictMode` does nothing twice, React's warnings are not printed, a page is cached as in production.
- `package.json`, `next.config`, `tsconfig.json` and `next-env.d.ts` are ours. A problem cannot have them; what it may set is in `setup`, below.

## setup

```json
"setup": {"runs": "next", "entry": "app/page.tsx", "allow_new": false, "files": [
  {"path": "app/page.tsx", "content": {"$file": "start/app/page.tsx"}},
  {"path": "app/layout.tsx", "content": {"$file": "start/app/layout.tsx"}, "read_only": true},
  {"path": "lib/rooms.ts", "content": {"$file": "start/lib/rooms.ts"}, "read_only": true}]}
```

| Field | Rule |
|---|---|
| `runs` | `"next"` |
| `entry` | The file the editor opens on: one of `files` |
| `files` | At most 24, 60 KB each, 180 KB together. **`app/layout.tsx` is always there** (Next.js does not build without it), read-only unless the problem is about it |
| Paths | `app/…`, `components/…`, `lib/…`, `public/…` (`.svg .txt .json`) and `proxy.ts`. Lowercase names. In `app/`, up to six folders, with Next.js's own forms: `[id]`, `[...rest]`, `[[...rest]]`, `(group)`, `@slot`, `_private`, and `(.)name`, `(..)name`, `(...)name` for a route that opens over the page |
| `cache_components` | `true` turns on version 16's Cache Components for this problem: `"use cache"`, `cacheLife`, `cacheTag`, and Partial Prefetching with it, as in a new project. Off unless given. With it, `dynamic`, `revalidate` and their like in a page or route do not build, and what is read at request time stands inside `Suspense` |
| `env` | `{"NEXT_PUBLIC_CITY": "Pune", "MARGIN": "18"}`: variables, the same at build and at run time. `NEXT_PUBLIC_…` goes into the browser's scripts, the rest stays on the server. Capitals, digits and `_`; no other `NEXT_…`, no `NODE_…`, `TURBO…`, `PORT`. The learner is not shown them: name them in the statement |
| Endings | `.tsx .ts .jsx .js .css .module.css .json .svg .txt` |
| `slug` | Starts with `web-next-` |

`reference` and `wrong` are laid over it as in any web problem. The starter must fail a check, but it should build.

**Placement:** folder `content/launch/W9/<chapter>/problems/<slug>`, track `web-w9`, and the chapter's title as `module`.

## A check

```json
{"id": "adds", "hidden": false, "title": {"en": "…", "hg": "…"}, "path": "/items", "fresh": true, "steps": […]}
```

| Field | |
|---|---|
| `path` | Where the page opens. `/` unless given |
| `width`, `height` | As in a web problem |
| `fresh` | **`true` on every check that changes what the server keeps** (adds, deletes, counts, fills a cache). See below |
| `cookies` | `true` keeps the cookies of one `request` step for the next. The browser always keeps its own; the two never share |

The page opens at the first step that needs a page. So a check of requests alone opens none, and a check that first sends a `POST` and then looks
at the page sees what it did. Every check has a browser with no cookies and no storage.

### State between checks

One build and one server serve all the checks of a solution: first those without `fresh`, in their order, then those with it. **What a check leaves in the server's memory or caches is there for the
next one, unless `fresh` is true.** With `fresh`, the check gets the server exactly as the build left it, in a new process, **and the check after it
does too**: so a check marks only itself, and never has to think of its neighbours. It costs a start of the server (a third of a second, one under gVisor), not a build.

`check-cli` does the reference's checks a second time from last to first, and fails a check that passes only after another.

### Steps for the browser

All of WEB-PROBLEM.md's actions and expectations, and four more:

| Step | |
|---|---|
| `{"do": "open", "path": "/rooms/2"}` | As typed into the address bar: the page is loaded anew. Cookies stay |
| `{"expect": "address", "is": "/rooms/2"}` | or `has`. The path with its query, as the address bar shows it |
| `{"do": "back"}` | The browser's Back button: tells `push` from `replace` |
| `{"expect": "scripts", "lacks": "MARGIN-18"}` | or `has`. The text of all the scripts the site has sent the browser in this check, in its own capitals: that a secret, or a part that should load later, is not there. The build shortens names, never texts: look for a text |

- An action waits until React has taken the page over, so a click is never lost. Expectations and missing elements are given 3 s.
- **`stays`** says that since the page opened (or since the last `open`) the browser never loaded a page: a `<Link>`, `router.push` and a server action pass, a plain
  `<a href>` and a form that reloads do not.
- `noErrors` catches a hydration mismatch too.
- The first page of a check comes whole, so the fallback of a `Suspense` or a `loading.tsx` cannot be seen there. By a `<Link>` a `loading.tsx` is seen, but not the fallback of a `Suspense` inside the page: each answer reaches the browser whole. To hold that a page is streamed, ask it from a read-only route of the project (next section) and read it piece by piece.
- `source` works with the project's paths: `{"expect": "source", "file": "app/page.tsx", "lacks": "use client"}`.

### Steps for the server

The steps of a server problem ([SERVER-PROBLEM.md](SERVER-PROBLEM.md) has each in full): `request`, `together`, `restart`, `wait`, and the expectations `status`, `header`, `json`,
`body`, `log`, `running`. Not here: `run`, `output`, `exit`, `file`, `db`.

```json
{"do": "request", "method": "POST", "path": "/api/items", "json": {"name": "Cap", "place": "Bus"}, "save": {"id": "$.id"}},
{"expect": "status", "is": 201},
{"expect": "header", "name": "location", "is": "/api/items/{{id}}"},
{"do": "open", "path": "/items/{{id}}"},
{"expect": "visible", "on": {"role": "heading", "name": "Cap"}}
```

- They come from outside the browser: no cookies of the page, no `Origin`. A redirect is not followed: hold `status` 307 and `location`.
- `{"do": "request", "path": "/"}` then `{"expect": "body", "has": "…"}` holds what the **server** drew, before any script: the way to check that something is a server component's work, or
  that a secret is not in the page. React writes `<!-- -->` between pieces of text (`Floor <!-- -->2`), so look for one piece.
- A server action is tested through its form in the browser, never by a request: its address changes with each build.
- `restart` is a new process on the same files: memory is gone, cached pages stay. A check with it gets a fresh server after it without asking.

## What to know when writing

- **A build or type error is the verdict** ("did not build"), shown as `app/page.tsx:10:19  TS2322: …`. The compiler's errors come first; the types are checked once it compiles. A wrong
  solution that does not build is allowed; at least two must build and fail a check.
- **Data the server keeps:** a module that a page and a route handler both import is built twice, so a plain `const items = []` is two lists. Keep it on `globalThis`, in a read-only `lib/store.ts`, as
  the second example does.
- **A page without anything dynamic is drawn at build time** and stays so. When the data changes, the page needs `export const dynamic = "force-dynamic"` or the action needs `revalidatePath`. Say in the
  statement which behaviour is wanted, or make it the problem.
- Never hold a check to an exact time or a random value: the clock is UTC, and a page drawn at build time holds the build's clock.
- Server code may ask its own site at run time, on the judge too: `` fetch(`http://127.0.0.1:${process.env.PORT}/feed`) ``, always with `process.env.PORT`. `localhost:3000` is the browser's name for the site: nobody answers there on the server's side. While it builds nothing answers there. A learner's page should call the function instead; this is for a read-only route that tests something, such as a stream.
- In the browser the site is `http://localhost:3000`; cookies with `secure` and `httpOnly` work.
- Hidden checks use other data: another `[id]`, another query, other text typed. The files of the project are the same for all checks.

## Check it

```
npm ci && npm run build
node packages/webjudge/dist/check-cli.js --unsafe-local content/launch/W9/web-next-server-and-client/problems/web-next-study-rooms
```

The first run installs Next.js beside the repository's own packages (500 MB, `packages/webjudge/next-kit`, from its own lock file). After that a problem with four wrong solutions takes about
a minute. `--verbose` names what the starter fails, `--only id,id` does these checks alone. Then the schema and the rules:

```
node scripts/content-validate.mjs --no-run <item folder>/item.json
```

Both must be clean. On your own machine or a disposable container only: the project's code runs there without a sandbox.
