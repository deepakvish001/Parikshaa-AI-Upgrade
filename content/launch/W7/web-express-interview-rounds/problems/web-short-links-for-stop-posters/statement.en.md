A city's bus company puts posters at its stops, each with a short link, and wants to know how many follow it. **Write `links.js`.** The other files are locked: `load()` and `save(list)` in `store.js` keep the links in a file, `now()` in `clock.js` gives the time in ms, and `POST /clock` moves it on.

**`POST /links`** `{"url": "https://bus.example/fares", "stop": "Dadar TT"}`, header `X-Key: print-shop-2`

- `201`, the header `Location: /links/<code>` and the link below. A new code each time, 6 small letters or digits.
- `401` without `X-Key`.
- `400` if `url` is not a whole `http` or `https` address, `stop` is missing or only spaces, or the body is not JSON.
- **The limit:** a key may send 5 of these in any 60 seconds. One more gets `429` and `Retry-After`: the whole seconds until the next is taken. A `400` counts too, a `429` does not. A restart may forget this.

```json
{"code": "k3x9ab", "url": "https://bus.example/fares", "stop": "Dadar TT", "visits": 0}
```

**`GET /:code`**: `302` to the `url`, query and all, and one visit more.

**`GET /links/:code`**: the link, with its `visits` until now.

- Unknown code: `404` for both.
- Every error is `{"error": "..."}`, words your own.
- Many may follow a link at the same moment. Each counts.
- A link or visit that was answered is still there after a restart.

Use `express` and Node's own modules. The server listens on `process.env.PORT`.
