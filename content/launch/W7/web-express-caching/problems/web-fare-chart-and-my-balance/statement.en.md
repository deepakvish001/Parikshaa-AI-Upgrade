On Nagpur's city bus site an old notice stays on phones, and an office network's shared cache could show one passenger's balance to another. **Finish `server.js`** so that every answer carries the right `Cache-Control` header.

| Answer | Who may keep it, how long | Directives |
|---|---|---|
| `GET /fares` | Anyone, 1 hour | `public`, `max-age=3600` |
| `GET /passes/:no` | Only the passenger's own browser, 1 minute | `private`, `max-age=60` |
| `GET /buses/:no/place` | Nobody | `no-store` |
| A file with a hash in its name | Anyone, 1 year, never ask again | `public`, `max-age=31536000`, `immutable` |
| Any other file, and the page at `/` | May be kept, but ask before each use | `no-cache` |
| Every `404` | Nobody | `no-store` |

- Send only the row's directives, in any order.
- A **hash** here is six characters from `0-9` and `a-f` between two dots: `app.4f2a91.js`. `print.min.css` has none. The next release brings other files.
- Bodies stay as they are. An unknown pass, bus, file or address gets `404` and `{"error": "Not found"}`.

Example: `GET /passes/NG-2041` answers `200`, with

```
Cache-Control: private, max-age=60

{"holder": "Asha Patil", "balance": 340}
```

The files are in `public`, the data in `data.js`. The server listens on `process.env.PORT`. You may use `express` and Node's own modules.
