A clinic lets its partners (a medical store, a lab, the reception tablet) search for free appointments. This morning the store's new program asked without a pause, and reception could not book for anybody. **Finish `searchLimit` in `limiter.js`.** `who.js` has already put the partner's name into `req.caller`.

**`GET /slots`**, header `Authorization: Key shanti-41`:

| Case | Answer |
|---|---|
| The first 5 searches of a partner in one clock minute | `200` and the list |
| Every search after that in the same minute | `429` |

- A **clock minute** runs from `10:00:00` until just before `10:01:00`, whenever the first search came. With the next minute everybody has 5 again, whatever was refused before.
- Each partner has a count of its own.
- A `429` carries `{"error": "…"}` with words of your own, and the header `Retry-After`: the seconds until the next minute begins, a whole number, **rounded up**.

Example: Shanti Medical Store searches five times at `10:00:00`. At `10:00:20` it asks again:

```
429
Retry-After: 40
{"error": "Too many searches. Please wait for the next minute."}
```

Take the time from `now()` in `bench.js` (milliseconds), not from `Date.now()`. `/bench/...` is only for this exercise: it moves the clock, which else stands still. A real server has nothing like it. The server listens on `process.env.PORT`.
