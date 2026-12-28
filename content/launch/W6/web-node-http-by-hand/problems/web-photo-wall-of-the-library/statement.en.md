The library's photo wall goes online. What hangs on it lies in the folder `wall/`. **Finish `server.js`** so that a browser can ask for each file. The server listens on `process.env.PORT`.

| `GET` | Status | Answer |
|---|---|---|
| `/` | `200` | the file `wall/index.html` |
| `/wall.css`, `/book%20fair%202026/stalls.csv` … | `200` | that file of the folder `wall/`, unchanged |
| no such file, or a folder | `404` | your own words |
| an address whose `%` codes are broken, such as `/%` | `400` | your own words |

**Names.** A name may hold spaces and Hindi letters; in an address they are written in `%` codes. `hang.js` (read-only) makes a few such files when the server starts. A query, as in `/wall.css?v=2`, changes nothing.

**The content-type** follows the name's ending:

| Ending | content-type |
|---|---|
| `.html` | `text/html; charset=utf-8` |
| `.css` | `text/css; charset=utf-8` |
| `.txt` | `text/plain; charset=utf-8` |
| `.svg` | `image/svg+xml` |
| `.json` | `application/json` |
| any other | `application/octet-stream` |

**Only the wall is public.** Beside it lie `members.json` with phone numbers, and `wall-old/` with photos that were taken down. Whatever a caller writes, nothing outside `wall/` may go out. `/..%2fmembers.json` gets `404`, as if there were nothing.

After every bad request the server goes on.
