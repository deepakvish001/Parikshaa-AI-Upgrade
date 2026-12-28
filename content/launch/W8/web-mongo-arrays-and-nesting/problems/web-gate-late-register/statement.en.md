The bell has rung, and several monitors stand at the school gate, each with a phone. For every late student one of them presses the class. One document is one day:

```json
{"_id": "2026-07-14", "rows": [{"cls": "7B", "late": 3}, {"cls": "6A", "late": 1}]}
```

**In `register.js`, finish the three functions.** `days` is the collection.

| Function | What it does | Promise of |
|---|---|---|
| `oneMore(days, date, cls)` | one more for this class; without a row yet, a new row with 1 | `true`; `false`: no such day |
| `oneLess(days, date, cls)` | takes one back; at zero the whole row goes | `true`; `false`: no such day or no row |
| `lateIn(days, date, cls)` | only reads | the number, 0 without a row; `null`: no such day |

- When every press is answered, a class has at most one row, and no row stands below 1.
- Many press at the same moment, also for a class without a row. **Every press counts, and none is refused.** Ten presses for a new class make one row with 10.
- With 3 in a row and five take-backs at once, three succeed and two get `false`.
- An unknown day is never created.

`server.js` calls them and cannot be changed:

| Request | Answer |
|---|---|
| `POST /days/2026-07-14/late/7B` | `204`: one more |
| `DELETE /days/2026-07-14/late/7B` | `204`: one less |
| `GET /days/2026-07-14/late/7B` | `200` and `{"cls": "7B", "late": 3}` |
| `GET /days/2026-07-14` | `200` and the rows, in any order |

`false` and `null` become `404`.
