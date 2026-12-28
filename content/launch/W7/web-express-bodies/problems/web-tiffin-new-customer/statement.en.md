A family in Baner wants tiffins. The app sends their name, area and rotis to `POST /customers`. The server keeps them, but it answers only `{"ok": true}`, so the app does not know which number the family got. And last week someone added `"balance": 5000` to the request, and had 5000 rupees of tiffins paid for.

**In `server.js`, write `POST /customers` properly.** The two `GET` routes work. `customers.js` holds the list, `nextId()` and `today()`; you cannot change it.

| Request | Status | Answer |
|---|---|---|
| `POST /customers` | `201`, with the header `Location: /customers/42` | the whole new customer |

- The caller chooses three things: `name`, `area` and `rotis`. They are kept as they were sent, `0` rotis too.
- The server sets the rest: `id` is a number from `nextId()`, `balance` is `0`, `vip` is `false`, `since` is `today()`.
- Everything else in the body is ignored, with no error: an `id`, a `balance`, or a field we have never heard of.
- `Location` is the address of this new customer. `GET` on it gives the same JSON as the `POST` did.

**Example.** `POST /customers` with

```json
{"name": "Sagar Kulkarni", "area": "Baner", "rotis": 5, "balance": 5000}
```

answers

```json
{"id": 42, "name": "Sagar Kulkarni", "area": "Baner", "rotis": 5,
 "balance": 0, "vip": false, "since": "2026-03-09"}
```

The app always sends the three fields, so you need not check them.
