Last year's diary still links to `/treks/neel-valley`, a trek that the club no longer has. The page answers `Sorry!`, and with the status 200, as if all were well. So search engines keep the dead page in their lists.

**Finish three files:** `app/treks/[slug]/page.tsx`, `app/treks/[slug]/not-found.tsx` and `app/not-found.tsx`. The treks come from `lib/treks.ts`, which is ready.

| Address | Status | What the page shows |
|---|---|---|
| A trek, `/treks/chandni-pass` | 200 | The heading `Chandni Pass` and the text `3 days` |
| A trek that is called off, `/treks/barfila-lake` | 200 | The heading `Barfila Lake` and the text `Called off: snow on the road` |
| No trek, `/treks/neel-valley` | 404 | The heading `No such trek`, and a link `See all treks` to `/treks` |
| Any other unknown address, `/shop/boots` | 404 | The heading `Nothing at this address`, and a link `Go to the first page` to `/` |

- A trek that is called off still exists: `calledOff` holds the reason, and people want to read it.
- The address bar keeps the address that was asked for.
- The club's green bar stays at the top, also for an unknown trek.
