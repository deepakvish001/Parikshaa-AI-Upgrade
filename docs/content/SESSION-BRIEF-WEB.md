# Brief for a content session: Web Problems (W0 onwards)

About 900 web problems, from the first tag to whole components, written in many sessions at once; premium quality; every small topic covered; **every
problem seen in a real browser before it is done**. Your folder (`W…`), chapters and counts are in your first message; your branch is yours alone. The coordinator
joins, imports and updates the tracker. Touch only your chapters' folders in `content/launch/`. Open no pull request.

**Ours only.** Never open a site of front-end challenges or its solutions, and never write from memory of one. HTML, CSS and the DOM belong to everyone; the
story, page, names, texts, data, checks, hints and editorial are your own. The famous stock tasks (counter, todo list, accordion, star rating, holy grail, tic-tac-toe,
memory game, calculator, stopwatch, modal as such) are not set as they are: keep the idea it teaches, find our own page for it, and change a rule so that a pasted solution fails.

**The form** is [WEB-PROBLEM.md](WEB-PROBLEM.md): read all of it, it lists every action and expectation. Words follow "What makes a good problem here" in
[COMPACT-PROBLEM.md](COMPACT-PROBLEM.md).

**The whole example** is a live item, always valid: [web-tea-bill-split](../../content/launch/W2/web-reading-inputs/problems/web-tea-bill-split) (statement, start, reference, four wrong
solutions, three shown and three hidden checks, both editorials). For layout see [web-canteen-price-board](../../content/launch/W1/web-grid-and-breakpoints/problems/web-canteen-price-board),
for the keyboard [web-hostel-block-tabs](../../content/launch/W3/web-tabs/problems/web-hostel-block-tabs), for pure HTML [campus-bus-timetable](../../content/launch/W0/tables/problems/campus-bus-timetable).

**Setup (once).** `npm ci && npm run build`. Chromium: found by itself on a cloud session; else `CHROMIUM_PATH`.

## How to work: fast

- You only coordinate. One subagent per 4 problems, **three at a time** (each check run is a real browser), a fresh one each time. A chapter's second writer is told the
  ideas, slugs and stories of the first. Brief it with: its chapter and `n`'s, this file, WEB-PROBLEM.md, the example folder, its story world, the slugs taken.
- A writer plans all four in three lines each (the page, the one idea, how people get it wrong), then writes the files. While writing, run
  `node packages/webjudge/dist/check-cli.js <item folder>`: it says which check caught what, in seconds. At the end
  `node scripts/content-validate.mjs --unsafe-local <item.json ...>` until all say PASS, reading only lines with error or FAIL. Every command stays under 4 minutes.
- **Look at it.** Screenshot the starter and the reference at 1280 and 375 px and open the pictures. A page that looks poor is not done.
- After each chapter: count its levels, commit (`Content W1: web-flex-rows (8 problems)`) and push. Push at least every 30 minutes, items that PASS only.
- Never print whole files or logs. Never use an API key from the environment. Nothing goes to staging or a database.
- At the end: `send_message` to the session that created you in at most 5 lines: counts per level, topics not covered, what you trust least.

- **A chapter that already holds a problem** (ten do): it counts in the card. Leave its files alone but for `placement.position`; positions 1, 2, … run through the whole chapter, easiest first.

## The problem

- **Names:** a chapter's folder and every slug start with `web-`; chapters, their titles, counts and `cover` points are in `docs/content/curriculum/language-tracks.json`; a folder's manifest is there already, never change it (made by `node scripts/content-compact.mjs manifest <folder>`).
- **One thing taught**, named in `tags.patterns`, never in the title or statement. L0: one new thing, said plainly. L1: that thing in a real page. L2: two things together, or an edge case that
  matters. L3: a component with keyboard, focus and states. L4: the difficulty is the design of the state, not the length.
- **The statement says everything a check holds**: ids, classes, labels, exact texts, sizes, widths, and each case (empty, none found, second use). In bold, what to write and in which file. End with an example. 90 to 220 words.
- **Lock what is not the lesson** (`read_only`): a DOM problem locks its HTML and CSS, a CSS problem its HTML. The learner sees at once where the work is, and Studio opens on that file.
- **The starter looks good** in the first second (base colours, type and spacing are given) and fails for the right reason. No error in the console.
- **The reference** is what we would show a learner: short, modern, accessible, `textContent` before `innerHTML`, `button` before `div`, no library, no `!important`.
- **Stories** of everyday India (hostel, mess, bus, shop, cricket, festival, village, office); one or two lines. No picture from the net: a project `.svg` or inline SVG.

## The checks

- 5 to 9: at least 3 shown, 2 hidden. The shown ones are the statement's own examples; the hidden ones use **other data, other widths, a second use, the keyboard, the empty case**.
- Find elements as a user does: role and name, label. An id or class only when the statement names it. A right answer written in another way must pass: before you finish, write a second right solution of
  another shape in `/tmp` and run the checks on it.
- Layout: test on both sides of each breakpoint (599 and 600), with 2 px of room; never an exact text width. Colours only where the statement gives them, as `rgb(…)`.
- `source` only for a rule the page cannot show ("no inline style"). `wait` only for something timed.
- Write `say` wherever the made sentence would name something the learner has not met.
- **Wrong solutions**, 3 or 4: what people really send (a placeholder for a label, `change` for `input`, a list not cleared, a fixed width, works by mouse only, focus lost, the limit tested too early). Each passes most
  checks and is caught by one or two; at least one only by a hidden check.

## TypeScript and React (W4, W5)

How such a project is built, and what it may import, is in [WEB-PROBLEM.md](WEB-PROBLEM.md), "TypeScript and React". Four live examples:
[web-parcel-desk](../../content/launch/W4/web-unions-and-narrowing/problems/web-parcel-desk) (a union), [web-sports-day-boards](../../content/launch/W4/web-generic-helpers/problems/web-sports-day-boards) (a generic helper),
[web-print-shop-bill](../../content/launch/W5/web-react-state/problems/web-print-shop-bill) (`.jsx`, state) and [web-sunday-stall-order](../../content/launch/W5/web-react-lists/problems/web-sunday-stall-order) (`.tsx`, shared state and keys).

- **In a TypeScript problem the types do the work.** The first error the learner reads points at a real bug (`shelf undefined` on the page), or stands in a read-only file and says that their function lost
  something. A problem that would be the same in plain JavaScript belongs to W2. Give the data and its types in a read-only file, and a read-only `main.ts` that uses what the learner writes.
- **In a React problem the page is the test, never the code.** Say what the page does; do not ask for a hook by name. `main` is read-only. Function components and hooks alone, but for an error boundary, which is still a class.
- **Make the mistake visible.** Production React warns of nothing. Rows that move while a person types show a wrong `key`; a Clear button shows a copied state; a second visit shows a list that was sorted in place.
- **Mistakes to aim at:** TypeScript: a truthy test that loses `0`, a missing optional field printed as `undefined`, `default` that swallows a case, `any` or `as` to silence an error.
  React: a value kept in state that follows from other state, reading state right after setting it, `key={i}`, `useState(prop)`, changing the old array, an effect where a constant would do.
- **What there is, and is not.** All of React 19.3 works here, `use`, `lazy` on a file of the project, `createPortal`, `useActionState`, `useOptimistic` and `useEffectEvent` too. There is no router, no store library, no test
  library, no CSS in JS and no network. Data that takes time comes from a read-only `server.ts` that gives a promise after 50 to 300 ms, and fails when the problem needs it to; nothing by chance, no `Math.random`.
- **Counting draws** (chapter "Drawing less"): a read-only row that counts its own draws and shows the number. Compare before and after one click, never the first number: React may draw twice at the start, as after an
  error boundary has caught something.
- **Cards that say a hook's name** say what the chapter teaches, for you. The statement still says only what the page does, unless the learner is asked to write that very hook.
- In "Interview rounds" the starter is a page that nearly works, or a brief as an interviewer gives it: one screen of text, every rule that a check holds written down, solvable in 30 minutes.
- In a second right solution use another hook (`useReducer`), another shape of state and other markup: the checks must not care.

## Before a problem is done

PASS · looked at on a laptop and a phone · every number, text and code span the same in both languages · a second right solution passes · the reference has no console error · the easiest problem of a chapter
can be solved by someone who read only the chapters before it.
