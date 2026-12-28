Kochi's fare API sends `fare`, in rupees. It becomes `farePaise`, in paise. Not all apps can change on one day, so there are two steps. **Write both in `server.js`.** `STEP` in the environment is `1` or `2`; without it, `1`. You cannot change `fares.js`, which keeps the fares.

**Step 1: both names**

- `GET /fares/12A` answers `{"route": "12A", "fare": 15, "farePaise": 1500}`.
- `PUT /fares/12A` takes `fare`, `farePaise`, or both, and answers `200` like the `GET`. `fare` may be `19.99`, and `0` is a fare too.
- Both, but unequal: `400`, and nothing is saved. Neither: `400`.
- Each answer to a `PUT` **with `fare` in it** carries three headers, and no other answer does:
  - `Deprecation`, since when `fare` is old: 1 January 2027, 00:00 UTC, in seconds since 1970, written like `@1700000000`
  - `Sunset`, when it ends: 1 July 2027, 00:00 UTC, written like `Tue, 14 Nov 2023 22:13:20 GMT`
  - `Link`: `</help/fare-paise>; rel="deprecation"`
- `GET /old-callers` answers `{"apps": ["conductor-app"]}`: who has sent `fare`, each name once, from the header `X-App`; without it, `unknown`.

**Step 2: the old name is gone**

- Answers have no `fare`: `{"route": "12A", "farePaise": 1500}`.
- A `PUT` with `fare` in it gets `400`.

A `400` has `{"error": "..."}`, your own words. The server listens on `process.env.PORT`. You may use `express`.
