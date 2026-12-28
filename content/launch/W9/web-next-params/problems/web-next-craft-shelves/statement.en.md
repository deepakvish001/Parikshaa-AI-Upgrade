The big tent of the fair has shelves within shelves, and the site follows them: `/craft/bedroom/quilts/godhadi`. But however deep the address goes, the page shows only the shelf of the first row.

A folder named `[...path]` takes **all the rest** of an address. `params.path` is a list of texts, here `["bedroom", "quilts", "godhadi"]`.

**Finish `app/craft/[...path]/page.tsx`.**

- The page shows the shelf the address leads to, each name inside the one before. `firstRow` in `lib/shelves.ts` is the start. The heading is the shelf's `name`.
- Under it stands one `<li>` for each shelf inside, a link with its name, or one for each of its `things`.
- The line "You are here" names every shelf on the way: `All shelves`, `Bedroom`, `Quilts`, `Godhadi`. All are links but the last, which has `aria-current="page"`.
- If any name in the address does not fit, the server answers 404.
- Shelves got new names **for good**: `nameToday()` in `lib/moved.ts` knows them. An address with old names, at any place, answers 308 and leads in one step to the same place with today's names.
- `/craft/this-week` leads to `shelfOfTheWeek` **for now**: status 307, because it changes every Monday.

**Example.** `/craft/floor/carpets/panja` leads with 308 to `/craft/floor/durries/panja`. `/craft/garden` answers 404.

The classes in the file are ready; `list` alone suits the things.
