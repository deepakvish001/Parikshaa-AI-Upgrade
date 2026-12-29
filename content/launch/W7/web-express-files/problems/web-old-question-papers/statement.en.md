**Make the route in `server.js` safe, and make it answer well.** It serves old question papers from `papers/`, one folder for each year, but reads whatever it is asked. Beside it lies `papers-locked/`, which nobody may see.

`shelf.js` is given and read-only: it puts the papers on the disk and gives you `root`, the whole path of `papers/`.

| `GET /papers/<name>` | Answer |
|---|---|
| a paper that is there | `200` and its text |
| the name leads out of `papers/`, begins with `/`, or holds a zero byte (`%00`) | `400` and `{"error": "Bad paper name"}` |
| a safe name, but no file there, or it is a folder | `404` and `{"error": "No such paper"}` |

For example, `GET /papers/2019/physics%20set%201.txt` gives the paper, `GET /papers/2019` a `404`, and `GET /papers/../shelf.json` and `GET /papers/..%2fshelf.json` each

```json
{"error": "Bad paper name"}
```

Honest callers must still be served: a name may hold spaces, Hindi, a `%`, or two dots inside it, as in `2021/maths..final.txt`.

Express has decoded the name once, and that is the name. `..%252fshelf.json` is therefore only an odd file name with nothing there: `404`.

The server listens on `process.env.PORT`. You may import `express` and what Node itself has.
