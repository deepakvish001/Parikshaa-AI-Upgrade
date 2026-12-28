The clinic's site now has **two servers** behind our proxy, and one database. **Write `gate(rule)` in `gate.js`**, the middleware before each route. The rules stand in `rules.js`:

| Route | In a clock minute | One caller is |
|---|---|---|
| `POST /login` | 5 | an address |
| `GET /slots` | 10 | the person if signed in, else the address |
| `POST /bookings` | 3 | a person, from any address |

- More than that: `429`, `{"error": "…"}` (your words), and `Retry-After`: whole seconds, rounded up, until the next minute of the clock.
- **Both servers count together**, also for requests at the same moment. `db.js` is the shared, slow database: `get`, `set`, `add`. Variables in `gate.js` are not shared.
- Each route has a count of its own.
- Rows end with their minute: `endsAt` is that moment in milliseconds.

**The address.** `PROXIES` says how many proxies of ours stand in front. Each adds, at the **right** end of `X-Forwarded-For`, the address it was called from. With `1` the last address is the caller's, with `2` the last but one. Anything further left was written by the caller. With `0`, or without the header, take `req.socket.remoteAddress`.

Example, `PROXIES=1`: `X-Forwarded-For: 192.0.2.4, 203.0.113.7` comes from `203.0.113.7`.

`req.person` is the signed-in person or `undefined`. Use `now()`, not `Date.now()`. `/bench/...` and the header `x-bench-server` (`one` or `two`) are only for this exercise: they move the clock, count the rows and pick the server. A real server has nothing like it.
