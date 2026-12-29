**Make unknown addresses answer with status 404 and a helpful page.** Finish three files: `app/treks/[slug]/page.tsx`, `app/treks/[slug]/not-found.tsx` and `app/not-found.tsx`. The treks come from `lib/treks.ts`, which is ready. Today `/treks/neel-valley`, a trek the club no longer has, answers `Sorry!` with status 200, as if all were well.

| Address | Status | What the page shows |
|---|---|---|
| A trek, `/treks/chandni-pass` | 200 | The heading `Chandni Pass` and the text `3 days` |
| A trek that is called off, `/treks/barfila-lake` | 200 | The heading `Barfila Lake` and the text `Called off: snow on the road` |
| No trek, `/treks/neel-valley` | 404 | The heading `No such trek`, and a link `See all treks` to `/treks` |
| Any other unknown address, `/shop/boots` | 404 | The heading `Nothing at this address`, and a link `Go to the first page` to `/` |

- A trek that is called off still exists: `calledOff` holds the reason, and people want to read it.
- The address bar keeps the address that was asked for.
- The club's green bar stays at the top, also for an unknown trek.
