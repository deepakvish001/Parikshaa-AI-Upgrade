An insurance man turns the pages of a repair shop's closed jobs. The deeper he goes, the more the database has to read, and when a job is closed meanwhile, he sees one twice. **Rewrite `pages.js`.** The other files are ready.

`GET /old` gives the first page, `GET /old?after=…` the one after it. Both call `page(after)`; `after` is `undefined` for the first page.

```json
{"jobs": [{"_id": 1149, "gadget": "Wet grinder", "closedOn": "2026-02-28T00:00:00.000Z"}], "next": "…"}
```

- 20 jobs a page: the newest `closedOn` first, and within one day the highest `_id` first.
- `closedOn` is a date that holds only the day. A day has up to 40 closed jobs. Job numbers do not follow the days.
- `next` is a text of your own making. The caller sends it back unchanged as `after`. On the **last** page it is `null`, also when that page is full.
- For a text that is not a cursor at all, such as `hello`, return `null`: the server answers `400`.
- A job closed on a **newer** day while someone turns the pages must not repeat or hide any job on the pages to come.
- No job at all: `{"jobs": [], "next": null}`.

The documents are in `closed`, with an index on `{closedOn: -1, _id: -1}`.

`GET /walk` turns all pages, from the first to the last, and tells what it saw. It measures every tenth page and the last one:

| In `/walk` | Means | Wanted |
|---|---|---|
| `missed`, `twice` | jobs never shown, jobs shown again | 0 |
| `mostKeys` | index keys read for the dearest page | at most 100 |
| `mostLooked` | documents looked at for the dearest page | at most 100 |
