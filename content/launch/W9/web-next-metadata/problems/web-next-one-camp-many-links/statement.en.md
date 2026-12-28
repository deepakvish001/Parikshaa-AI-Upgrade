Every camp has a page, such as `/camps/nashik`. All of them have the same title, and people send them round with tails: `?from=poster`, `?from=whatsapp`. Search then takes each tail for a page of its own.

Work in `app/camps/[slug]/page.tsx`. The root layout already adds ` · Raktdaan Camp` to each title and knows the site's address, `https://raktdaan.example`.

- **Title:** the town and the day. For Nashik the tab says `Nashik, 10 January · Raktdaan Camp`.
- **Description:** `Give blood at ` and the hall, with a full stop: `Give blood at Town Hall, Gangapur Road.`
- **Canonical address:** the page names its address without any tail, for example `https://raktdaan.example/camps/nashik`, however the visitor came.
- **One read:** the register counts how often `getCamp` is called. One visit to a camp's page costs **one** read, though both the title and the page need the camp.
- **Always new:** the office may move a camp at any time. The next visit shows the new day, in the title and on the page.
- **No such camp:** the answer is `404`, as it is now.

**Example.** After one visit to `/camps/nashik?from=poster`, `/api/reads` answers `{"reads": 1}`, and the page's `<link rel="canonical">` is `https://raktdaan.example/camps/nashik`.
