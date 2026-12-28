Orders that come by telephone are chalked on a board at the counter. In the evening Ganesh types them into his phone, one line for each, and sends this slip to the kitchen, which wants the tiffins of each area added up. He also sends a photo of the board, in case he mistyped. The server reads JSON only, so both get `500`.

**In `server.js`, make the slips and the photos work.** Slips come as `text/plain`, photos as `image/png`; you need not check the type.

| Request | Status | Answer |
|---|---|---|
| `POST /slips` with the text of a slip | `200` | the tiffins of each area, added up |
| `POST /photos` with a photo | `201` | its `id` (1, 2, 3 and so on) and its size in `bytes` |
| `GET /photos/1` | `200` | the same bytes, with the type `image/png` |
| `GET /photos/9`, no such photo | `404` | `{"error": "No such photo"}`, as now |

- A line is an area, a colon and a whole number. Spaces around the two do not count, and empty lines are skipped.
- Some phones end a line with `\n`, others with `\r\n`. Both give the same answer.
- A photo may be as large as 2 MB. The checks send a little text in place of a picture: for your server it is all bytes, and every one must come back.

**Example.** This slip

```text
Camp: 12
Baner: 5
Camp: 8
```

gives `{"Camp": 20, "Baner": 5}`. A photo of 14 bytes, sent first, gives `{"id": 1, "bytes": 14}`.
