Every evening Sharma aunty opens the day book: what was sold today? Each sale is a document in `sales` with `item`, `paise`, `phone` and `at`, a Date. A Date is one moment, the same all over the world; the shop's day, though, is an **Indian** day.

**Write `salesOfDay(sales, day)` in `day-book.js`.** `day` is a text such as `"2026-11-03"`. `server.js` is ready and calls it for `GET /sales?day=2026-11-03`.

- The day begins at midnight in India, `2026-11-03T00:00:00+05:30`. A sale at exactly that moment belongs to it.
- It lasts until the next midnight in India. A sale at exactly the next midnight belongs to the next day, and one half a second earlier still to this day.
- The last day of a month or a year is no different.
- Return a list, in any order, with **only** `item`, `paise` and `at` of each sale: no `_id`, and no `phone`. The cursor's method `project` tells the database which fields to send.
- A day without sales gives `[]`.

A `day` that is no date, such as `2026-13-40`, never reaches you: `server.js` answers it with `400`.

Example: one sale of bread at 00:15 at night, Indian time, on 3 November. `GET /sales?day=2026-11-03` answers

```json
[{ "item": "Bread", "paise": 4500, "at": "2026-11-02T18:45:00.000Z" }]
```

The `Z` time is the same moment, written in UTC.
