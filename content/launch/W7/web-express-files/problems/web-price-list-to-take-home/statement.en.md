Buyers want to take the market's price lists home. `price-lists.json` says for each list its `id`, the `name` a buyer should see, and the `file` in the folder `lists/`. All of these are given and read-only. **Finish the download in `server.js`.**

| Request | Answer |
|---|---|
| `GET /price-lists` | as now: every list's `id` and `name` |
| `GET /price-lists/:id/download` | `200`, the file's text as `text/plain`, saved by the browser under the list's `name` |
| … the `id` is not in `price-lists.json` | `404` and `{"error": "No such price list"}` |
| … it is there, but its file is gone from `lists/` | `404` and `{"error": "The file is missing"}` |

The header is `Content-Disposition`. It begins with `attachment` and holds

- for a name in plain English letters: `filename="Medical entrance guides.txt"`, in double quotes;
- for a name with Hindi in it: `filename*=UTF-8''` and then the name, percent-encoded as UTF-8 (a space is `%20`). Other parts beside it are allowed.

For example, `GET /price-lists/medical/download` has `Content-Disposition: attachment; filename="Medical entrance guides.txt"`. `GET /price-lists/old/download` gives

```json
{"error": "No such price list"}
```

A `404` must not be saved as a price list: it has no `Content-Disposition`. It also tells nothing of the server's folders or code.

The server listens on `process.env.PORT`. You may import `express` and what Node itself has.
