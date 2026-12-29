**Finish `app/craft/[...path]/page.tsx` so that addresses of any depth, such as `/craft/bedroom/quilts/godhadi`, show the right shelf.** A folder named `[...path]` takes **all the rest** of an address: `params.path` is a list of texts, here `["bedroom", "quilts", "godhadi"]`. Today only the first row's shelf shows.

- The page shows the shelf the address leads to, each name inside the one before. `firstRow` in `lib/shelves.ts` is the start. The heading is the shelf's `name`.
- Under it stands one `<li>` for each shelf inside (a link with its name), or one for each of its `things`.
- The line "You are here" names every shelf on the way: `All shelves`, `Bedroom`, `Quilts`, `Godhadi`. All are links except the last, which has `aria-current="page"`.
- If any name in the address does not fit, the server answers 404.
- Some shelves have new names **for good**: `nameToday()` in `lib/moved.ts` knows them. An address with old names, at any place, answers 308 and leads in one step to the same place with today's names.
- `/craft/this-week` leads to `shelfOfTheWeek` **for now**: status 307, since it changes every Monday.

**Example.** `/craft/floor/carpets/panja` leads with 308 to `/craft/floor/durries/panja`. `/craft/garden` answers 404.

The classes in the file are ready; `list` alone suits the things.
