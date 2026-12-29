**Write the four functions in `slips.js`** that find a shop's udhaar (credit) loans in `slips`:

```json
{ "customer": "Farida", "paise": 18000, "phone": "55500 11111", "givenOn": "a Date", "paidOn": null }
```

- `paidOn` is a Date when paid, `null` when checked and **not paid**, and absent on old slips **nobody has checked**.
- `phone` is `null` or absent when we have no number.
- `paise` is absent while the amount is open.

| Address | Function | Finds |
|---|---|---|
| `GET /unpaid` | `unpaid` | slips not paid, without the unchecked ones |
| `GET /unchecked` | `unchecked` | slips nobody has checked |
| `GET /calls?before=2026-10-01` | `toCall` | whom to call, see below |
| `GET /not-over/200` | `notOver` | every slip, paid or not, not over ₹200; open amounts too |

**Call** when the slip is not paid, **and** has a phone number, **and** is over ₹500 **or** was given before `before`. Exactly ₹500, or given exactly at `before`, is not enough by itself.

`before` is a Date, and `limit` in `notOver` is in paise. Each function returns a list of whole documents, in any order, or `[]`.

Farida's slip of ₹180 from 5 September is in `/calls?before=2026-10-01`, being old.
