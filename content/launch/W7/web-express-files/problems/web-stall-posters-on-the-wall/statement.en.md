The Sunday book market puts its posters on a small site. The list of stalls is done; the posters are handed out in a way that gives away far too much. **Finish `server.js`.**

Everything in the folder `public/` is meant for visitors. Nothing beside it is: `sellers.json` holds the sellers' phone numbers. All these files are given and read-only.

| Request | Answer |
|---|---|
| `GET /wall/` | `200`, the page `public/index.html` |
| `GET /wall/<file>` | `200`, that file of `public/`, with the `Content-Type` of its kind: `text/css` for `.css`, `image/svg+xml` for `.svg` |
| `GET /stalls` | as now: stall and name, no phone |
| anything else, by any method | `404` and `{"error": "Nothing here"}` as JSON |

For example, `GET /wall/exam-guides.svg` gives the poster. `GET /sellers.json`, `GET /server.js`, `GET /wall/sellers.json` and `GET /wall/holi.svg` (there is no such poster yet) each give

```json
{"error": "Nothing here"}
```

"Anything else" also means `GET /`, a `POST` to a poster's address, and an address that tries to climb out of the folder with `..`.

A poster that is put into `public/` tomorrow must be served without a change in your code.

The server listens on `process.env.PORT`. You may import `express` and what Node itself has.
