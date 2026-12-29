**Give each camp page, such as `/camps/nashik`, its own title, description and canonical address**, in `app/camps/[slug]/page.tsx`. Links are shared with tails like `?from=poster` and `?from=whatsapp`, and search treats each as a separate page. The root layout already adds ` · Raktdaan Camp` to each title and knows the site's address, `https://raktdaan.example`.

- **Title:** the town and the day. For Nashik the tab says `Nashik, 10 January · Raktdaan Camp`.
- **Description:** `Give blood at ` and the hall, with a full stop: `Give blood at Town Hall, Gangapur Road.`
- **Canonical address:** the page names its address without any tail, such as `https://raktdaan.example/camps/nashik`, however the visitor came.
- **One read:** the register counts calls of `getCamp`. One visit to a camp page costs **one** read, though both title and page need the camp.
- **Always new:** the office may move a camp any time. The next visit shows the new day, in title and page.
- **No such camp:** the answer is `404`, as now.

**Example.** After one visit to `/camps/nashik?from=poster`, `/api/reads` answers `{"reads": 1}`, and the page's `<link rel="canonical">` is `https://raktdaan.example/camps/nashik`.
