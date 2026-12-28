Sharma Kirana Store sells on udhaar, and every loan is a document in `slips`:

```json
{ "customer": "Farida", "paise": 18000, "phone": "55500 11111", "givenOn": "a Date", "paidOn": null }
```

- `paidOn` is a Date when the money came, and `null` when Imran has looked and it is **not paid**. Old slips that **nobody has looked at** have no `paidOn` field.
- `phone` is `null`, or is not there, when we have no number.
- `paise` is not there while the amount is still open.

**Write the four functions in `slips.js`.** `server.js` is ready and calls them.

| Address | Function | Finds |
|---|---|---|
| `GET /unpaid` | `unpaid` | slips that are not paid; no old slips nobody has looked at |
| `GET /unchecked` | `unchecked` | only the slips nobody has looked at |
| `GET /calls?before=2026-10-01` | `toCall` | whom to call today, see below |
| `GET /not-over/200` | `notOver` | every slip, paid or not, that is not over ₹200; slips with an open amount belong here too |

**Whom to call:** the slip is not paid (as in `unpaid`), **and** we have a phone number, **and** it is over ₹500 **or** was given before the date asked for. Exactly ₹500, or given exactly at `before`, is not enough by itself.

`before` reaches you as a Date, and `limit` in `notOver` as a number of paise. Each function returns a list of whole documents, in any order, or `[]`.

Example: Farida's slip of ₹180 from 5 September is in `/calls?before=2026-10-01`, because it is old.
