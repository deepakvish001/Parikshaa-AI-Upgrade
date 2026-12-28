The box of udhaar slips is full. Slips paid long ago can go; one that is **not paid** is money and must never be lost. Every slip is a document in `slips`:

```
{ _id: "S-104", customer: "Farida", paise: 18000, paidOn: <a date> }
```

`paidOn` is a date when the money has come, and `null` when it has not. Some old slips have no `paidOn` at all; they stay too.

**Write the two functions in `slips.js`.** `server.js` is ready and calls them.

`removeSlip(slips, id)`, for `DELETE /slips/S-104`, takes out this one slip:

| When | Give back | The caller gets |
|---|---|---|
| It was there and is gone now | `true` | 204 |
| No slip has this number (any more) | `false` | 404 |

`removePaidBefore(slips, day)`, for `DELETE /slips?paidBefore=2026-10-01`, takes out every slip paid **before that day began**, at midnight in India (`+05:30`). A slip paid on 1 October itself stays.

| When | Give back | The caller gets |
|---|---|---|
| `day` is a day | how many slips went, 0 too | 200 `{"deleted": 3}` |
| `day` is missing (`undefined`), empty, or no day, such as `yesterday` or `2026-13-40` | `null` | 400 |

After a 400 **not one slip may be gone**.

Example: with slips paid on 2 August, 30 September and 5 October and one unpaid, `paidBefore=2026-10-01` answers `{"deleted": 2}`.
