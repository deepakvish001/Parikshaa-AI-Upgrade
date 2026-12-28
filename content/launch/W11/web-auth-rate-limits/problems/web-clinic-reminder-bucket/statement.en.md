The clinic's branches remind patients by SMS. Last week one branch sent 300 at once, and the SMS company blocked the clinic. **Finish `sendReminders` in `reminders.js`** with a **bucket** for each branch.

- It holds 10 reminders at most and is full at the start. While it is not full, one comes back every 6 seconds.
- A batch of `n` takes `n`, or, if there are fewer, **nothing at all**.
- 3 seconds and then 3 more bring one back, even if somebody asked in between.
- Two batches may come at the same moment.

**`POST /reminders`** `{"appointments": [101, 102, 103]}`, header `Authorization: Key station-road`:

| Case | Answer |
|---|---|
| Enough in the bucket | `202` `{"sent": 3, "left": 7}`, sent with `send()` |
| Too few just now | `429` `{"error": "…", "left": 2}` and `Retry-After` |
| No list, an empty list, or more than 10 | `400` `{"error": "…"}`; nothing is taken |

`left` counts the whole reminders in the bucket now. `Retry-After` is the seconds (whole, rounded up) until there are enough for **this** batch. Example: 12 seconds after the bucket was emptied 2 are back, and a batch of 3 gets `Retry-After: 6`.

The words of `error` are yours. `who.js` puts the branch into `req.branch`. Use `now()`, not `Date.now()`, and no timer. `/bench/...` is only for this exercise: it moves the clock and shows the outbox. A real server has nothing like it. The server listens on `process.env.PORT`.
