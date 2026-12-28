# A web problem (`parikshaa.content/web-problem@1`)

A web problem gives the learner a few files (HTML, CSS, JavaScript) in the Code Studio, a live preview, and checks. The
checks are **data**: no test program. Run does the visible ones in the learner's browser; Submit does all of them in
Chromium on the web judge, and only that counts. The words follow [COMPACT-PROBLEM.md](COMPACT-PROBLEM.md) ("What makes a
good problem here"): our own story, simple English, simple Hinglish in Latin script with the same numbers and code.

## Folder

```
content/launch/W0/manifest.json                          the folder's own track, web-w0, with its chapters as modules
content/launch/W0/<chapter>/problems/<slug>/item.json
                                    statement.en.md, statement.hi-Latn.md, editorial.en.md, editorial.hi-Latn.md
                                    start/…, reference/…, wrong/<id>/…
```

Any string may be `{"$file": "statement.en.md"}`: the file's text, relative to `item.json`. Folders: W0 HTML pages, W1 CSS
layout, W2 DOM and events, W3 Small components, W4 TypeScript in the page, W5 React.

## item.json

```json
{
  "schema": "parikshaa.content/web-problem@1",
  "slug": "web-mess-menu-card", "version": 1, "title": "The mess menu card", "tier": "public", "text_language": "en",
  "difficulty": "easy", "level": "L1",
  "tags": {"topics": ["html"], "patterns": ["semantic-html"]},
  "authoring": {"author": "Parikshaa content team", "generated_with": "ai+human",
    "originality": "Our own story, files, checks and editorial; no other site's problem was read.", "review": {"state": "self-checked"}},
  "placement": [{"track": "web-w0", "module": "Forms and labels", "position": 1}],
  "statement": {"$file": "statement.en.md"},
  "setup": {"entry": "index.html", "allow_new": false, "files": [
    {"path": "index.html", "content": {"$file": "start/index.html"}},
    {"path": "data.js", "content": {"$file": "start/data.js"}, "read_only": true}]},
  "reference": [{"path": "index.html", "content": {"$file": "reference/index.html"}}],
  "wrong": [{"id": "div-buttons", "why": "Uses a div as the button, so the keyboard cannot reach it.",
    "files": [{"path": "index.html", "content": {"$file": "wrong/div-buttons/index.html"}}]}],
  "checks": [{"id": "heading", "hidden": false, "title": {"en": "One main heading", "hg": "Ek hi main heading"},
    "steps": [{"expect": "count", "on": {"role": "heading"}, "min": 1}, {"expect": "a11y", "rule": "headings"}]}],
  "hints": ["…", "…", "…"],
  "editorial": {"$file": "editorial.en.md"},
  "related": ["web-other-slug"],
  "translations": {"hi-Latn": {"title": "Mess ka menu card", "statement": {"$file": "statement.hi-Latn.md"},
    "hints": ["…", "…", "…"], "editorial": {"$file": "editorial.hi-Latn.md"}}}
}
```

| Field | Rule |
|---|---|
| `level`, `difficulty` | L0 and L1 are `easy`, L2 `medium`, L3 and L4 `hard` |
| `slug` | Starts with `web-` (that is what puts it on the Web Problems page), then 3 to 5 plain words; its folder has the same name |
| `placement` | `track` is the folder's (`web-w0` for W0), `module` is its chapter's **title** in `docs/content/curriculum/language-tracks.json`; `position` is 1, 2, … in the chapter, easiest first |
| `setup.files` | At most 12 files, 60 KB each, 180 KB together. Names: lowercase, one folder at most, ending `.html .css .js .jsx .ts .tsx .json .svg .txt`. The entry is `index.html`. No address outside the project works: no CDN, font or picture from the net |
| `read_only` | The learner sees it and cannot change it; the judge puts it back. Not in `reference` or `wrong` |
| `reference` | Only the files that differ; laid over `setup.files`. Passes every check |
| `wrong` | 2 or more, each laid over the **reference**. Real mistakes. Each fails a check, and at least one is caught by a **hidden** check |
| `checks` | 5 to 30: 3+ shown, 2+ hidden, ids unique. The starter fails at least one |
| `hints` | 3: a nudge, the idea, almost the answer. No code |
| `editorial` | Free headings (two or more `##`), 120 words or more in each language. `[[code-tabs]]` is where the reference's files are shown; without it they come at the end. No `editorial_length`, no complexity line needed |
| `translations["hi-Latn"]` | Everything above that a learner reads. Files and checks are never translated: a check's `title` and `say` hold `en` and `hg` |

Optional, as in an SQL problem: `origin`, `approaches`, `revision_card`, `check`, `doubts`, `follow_ups`, `facts`, `seo`, `video_url`.

## A check

A check opens the page **afresh** at `width` × `height` (1024 × 768 unless given; 240 to 1920 wide), does its `steps` in order and stops at the
first that fails. An action waits up to a second for its element, an expectation up to a second to come true.

**Which element** (`on`, `to`): one of
`{"css": ".card"}` · `{"role": "button", "name": "Add"}` (by role and accessible name, whole, any case) · `{"label": "Email"}` (a field
by its label) · `{"text": "Total"}` (the innermost element holding it). Add `"text"` to narrow, `"nth": 0` for one of several
(`-1` the last). Prefer role, name and label: any right markup then passes. Use `css` only for a class or id the statement names.

**Actions**

| Step | |
|---|---|
| `{"do": "click", "on": {…}}`, also `dblclick`, `focus` | |
| `{"do": "hover", "on": {…}}` | A check with a hover is done only on Submit (a script cannot make `:hover` true) |
| `{"do": "type", "on": {"label": "Name"}, "text": "Asha", "clear": true}` | `clear` empties the field first |
| `{"do": "press", "key": "Enter", "on": {…}}` | `Enter Escape Tab Shift+Tab Space Backspace Delete Home End ArrowUp…` or one character; without `on`, where the focus is |
| `{"do": "select", "on": {…}, "value": "veg"}` | By the option's value or its text |
| `{"do": "pointerDown", "on": {…}}`, then `{"do": "pointerMove", "to": {…}, "at": "bottom"}`, then `{"do": "pointerUp"}` | A press that is held: for dragging. `at` is `top` (3 px inside), `center` (unless given) or `bottom`, or `"x"` and `"y"` in px from `to`'s top left corner; `steps` is how many moves on the way (8). Other steps, expectations too, may stand between, but no click. Pointer events with `setPointerCapture` work, and so does `draggable` with `drop`. **Done only on Submit**, as a hover is. Nothing scrolls while it moves: `to` must be on the screen (give the check a `height`) |
| `{"do": "wait", "ms": 300}` | At most 2000; rarely needed |
| `{"do": "resize", "width": 360}` | |

**Expectations**

| Step | |
|---|---|
| `{"expect": "count", "on": {"css": "li"}, "is": 3}` | or `min`, `max`; none of them: at least one |
| `{"expect": "visible", "on": {…}}` | also `hidden` (not there, or not seen), `focused`, `checked`, `unchecked`, `disabled`, `enabled` |
| `{"expect": "text", "on": {…}, "is": "₹120"}` | or `has`, `lacks` (any case) |
| `{"expect": "texts", "on": {"css": "li"}, "are": ["Poha", "Idli"]}` | Every match's text, in order |
| `{"expect": "value", "on": {"label": "Name"}, "is": ""}` | |
| `{"expect": "attr", "on": {…}, "name": "aria-expanded", "is": "true"}` | or `has`, `"absent": true` |
| `{"expect": "style", "on": {…}, "prop": "display", "is": "grid"}` | Computed, on **every** match. Or `oneOf`, `not`, `min`, `max` (px). Colours as `rgb(…)`. `"pseudo": "::before"` |
| `{"expect": "size", "on": {…}, "minWidth": 44, "minHeight": 44}` | also `maxWidth`, `maxHeight`; every match |
| `{"expect": "arranged", "on": {"css": ".card"}, "as": "grid", "columns": 3, "gap": [16, 16]}` | also `"as": "row"`, `"column"` |
| `{"expect": "placed", "on": {…}, "to": {…}, "as": "centeredX", "within": 2}` | `inside above below leftOf rightOf centeredX centeredY alignedLeft alignedRight alignedTop alignedBottom` |
| `{"expect": "fits"}` | Nothing scrolls sideways |
| `{"expect": "a11y", "rule": "labels"}` | `labels alt names headings lang title landmark ids` |
| `{"expect": "noErrors"}` | No error from the page's scripts |
| `{"expect": "stays"}` | Since the page opened it has sent no form, followed no link to another page and opened no window: `preventDefault` was called. A `#place` on the page is not leaving. Put it after the click or Enter that submits |
| `{"expect": "source", "file": "style.css", "lacks": "float"}` | A file's own text without comments; only for a rule the page cannot show |

Any step may have `"say": {"en": "…", "hg": "…"}`: what the learner reads when it fails, instead of the made sentence. Write one where the
made sentence would name a selector the learner has not heard of.

## TypeScript and React

Files may end in `.ts`, `.tsx` and `.jsx`. The item and the checks stay as they are; the Studio and the judge build the project first, with the same TypeScript (6.0.3).

- **The page names the source file:** `<script type="module" src="main.tsx"></script>`. Each file is served under its own name, as a plain module.
- **Imports:** another file of the project (`./line`, with or without its ending), `react`, `react-dom`, `react-dom/client`. Nothing else: any other name is a build error. A style sheet is
  linked in `index.html`, never imported.
- **Types are `strict`.** `.ts` and `.tsx` are checked, in every file, the read-only ones too; `.js` and `.jsx` for syntax alone. **A project with a type error does not pass Submit**, though its
  preview runs. So the reference has none, and a starter may hold the very errors the problem is about.
- `null` checks bite: write `document.querySelector<HTMLSelectElement>("#day")!` in the files you give. The library is ES2022 with the DOM: no `toSorted`, no `Object.groupBy`.
- **A build has limits** (12 s of processor time, 512 MB): ordinary code is nowhere near them, a type that calls itself hundreds of times is.
- **React is 19.3.1, the production build.** No warnings in the console, not even for a missing `key`: a check has to show what goes wrong. `StrictMode` does nothing twice.
- **To hold "no `any`, no `as`"** use `source` with `lacks`: `": any"`, `"<any"`, `" as "`. A space at either end counts, so `" as "` is not found in `last`. Comments are left out, but for `@ts-ignore`
  and its like: `{"lacks": "@ts-"}` refuses them.
- A wrong solution that does not build counts as caught, but teaches little: prefer one that builds and fails a check.

## Node and Express

A problem whose answer is a program, not a page (docs/learn/WEB-STUDIO.md, part three). **None is written for learners yet:** it has a switch of its own, off. The item is the same, but for:

- `"setup": {"runtime": "node", "entry": "server.js", …}`. The scripts are `.js`: CommonJS, or `import` with a read-only `package.json` of `{"type": "module"}`. TypeScript is not taken yet.
- **Packages:** Node's own, and `express` 5.3, `zod`, `jsonwebtoken`, `cookie-parser`. No other, and no `npm install`. Express 5: `app.get("/*rest", …)`, and an `async` handler that throws gives a 500 by itself.
- **The program listens on `process.env.PORT`.** Say so in the starter: `app.listen(process.env.PORT)`. It has 10 s to listen, 5 s an answer, 256 MB.
- **Each check starts the program afresh**, with the project's files as sent: memory is empty, and so is every file it wrote. State lives between the requests of one check.
- The learner sees each request of a shown check, the answer and the program's log. A hidden check tells its verdict alone.

A check has `title`, `steps` and, if wanted, `"env": {"JWT_SECRET": "…"}` and `"cookies": true` (cookies come back with the next request, as in a browser). Its steps:

```json
{"do": "request", "method": "POST", "path": "/orders", "json": {"item": "chai"}, "save": {"id": "$.id"}}
{"do": "request", "method": "GET", "path": "/orders/{{id}}", "headers": {"Authorization": "Bearer {{token}}"}}
{"do": "together", "requests": [{"method": "POST", "path": "/seats/4"}, {"method": "POST", "path": "/seats/4"}]}
{"do": "restart"}
{"expect": "status", "is": 201}
{"expect": "statuses", "are": [201, 409]}
{"expect": "header", "name": "location", "is": "/orders/{{id}}"}
{"expect": "json", "at": "$.items[*].name", "is": ["chai"]}
{"expect": "body", "has": "…"}
{"expect": "log", "lacks": "secret"}
{"expect": "running"}
```

- A body is one of `json`, `form` or `body`. `save` takes a path of the JSON answer or `"header:location"`. What was saved is `{{name}}` later; alone in a JSON value it keeps its type.
- `json` holds `is` (the order of keys does not count, that of a list does), `has` (these keys, or this element, among others), `not`, `count`, `min`, `max`, `type` (`string`, `number`, `integer`, `boolean`, `array`,
  `object`, `null`, `date`) or `absent`. Without `at`, the whole answer. A path: `$.a.b`, `$[0]`, `$[-1]`, `$.list[*].name`.
- `status`, `header`, `json` and `body` speak of the last answer; after `together`, `nth` picks one, and `statuses` takes them in any order.
- A program without a server: `{"do": "run", "args": ["add", "chai"], "stdin": "…"}`, then `output`, `exit`, `log` or `{"expect": "file", "file": "data.json", "json": {…}}`. Such a check sends no requests.

Good checks of a server: ask for the status and for what the answer means, not for its exact words unless the statement gives them; send what is wrong as well (no body, a wrong type, an id there is not) and then `running`;
never hold two requests to the same millisecond, nor an id to a form the statement does not say.

## Good checks

- Check what a user can see or do, never how it was built. Two right answers written in different ways must both pass.
- Say in the statement every text, label, class, size and colour a check depends on.
- Hidden checks use other data and other widths than the shown ones: a page that hard-codes the shown case must fail.
- Fonts differ between machines: give text sizes 2 px or more of room (`within`), and never hold a page to an exact text width.
- One idea a check. A dozen steps on one page is fine when they are one story (add, add, delete).

- The preview's frame can fetch nothing, and neither can the judge's page: give data in a read-only `.js` file, not in a `.json` one to `fetch`.
- `:user-invalid` and `:user-valid` work in the preview and in Run as on the judge, in a style sheet or a `<style>`: a field is used once its form is submitted, or typed in and left.
  A script that asks `field.matches(":user-invalid")` gets the browser's own answer, which is always no in the preview: check the style, not that.
- `srcset` works with the project's own pictures, on `img` and `source`.
- The preview gives project files addresses of its own, so a check never looks for `img[src="a.svg"]`: use the `alt`, a role or a class.
- To see that something sticks or scrolls, focus an element low on the page and compare places with `placed`: there is no scroll step.


## Validate

```
npm run build && npx tsc -b packages/webjudge
node scripts/content-validate.mjs --unsafe-local content/launch/W0/*/problems/*/item.json
```

`--unsafe-local` starts the web judge on this machine (a disposable container only; `CHROMIUM_PATH` names the browser when it is not found by
itself). `--no-run` checks the schema and the rules alone. Every item must say PASS.
