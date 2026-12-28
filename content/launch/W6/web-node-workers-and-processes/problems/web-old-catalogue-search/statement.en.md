The village library's old catalogue can only be searched by a program from 2009, `old-search.js`. Now readers search from their phones. **Write `search(text)` in `catalogue.js`**: it runs the old program for the reader's text. All other files are read-only; the server listens on `process.env.PORT`.

`search` returns a promise of a list, one element for each line that the program printed. If the program failed, the promise is rejected.

**`GET /search?text=godan`** then answers:

| What happened | Status | Answer |
|---|---|---|
| Books were found | `200` | `["12 Godan (Premchand)"]` |
| Nothing was found | `200` | `[]` |
| The program failed | `502` | `{"error": "The old catalogue did not answer"}` |

**The old program** is called as `node old-search.js [--by-author] [--] <text>`. Its exit code says how it went: **0** found, **1** nothing found, **2** wrongly called, **3** the catalogue cannot be read. Sometimes the old computer kills it in the middle, by a signal, when some lines are printed already. All but 0 and 1 is a failure.

- The path of Node itself is `process.execPath`.
- The text comes from anybody. `Gulliver's Travels`, `Salt & Pepper` and `-2 Degrees` are titles and must be found. A text such as `Godan"; touch hacked.txt; echo "` is a text like any other: it finds nothing, and **nothing else happens**.
- After any text and any failure the server goes on.
