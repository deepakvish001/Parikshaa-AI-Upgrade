**`slips.js` ke chaar functions likho** jo `slips` se dukaan ke udhaar dhoondte hain:

```json
{ "customer": "Farida", "paise": 18000, "phone": "55500 11111", "givenOn": "a Date", "paidOn": null }
```

- `paidOn` paisa aane par Date, dekha aur **nahi aaya** to `null`, aur jin purani slips ko **kisi ne dekha nahi** unme hota hi nahi.
- Number na ho to `phone` `null` ya gayab.
- Rakam tay na ho to `paise` gayab.

| Address | Function | Kya |
|---|---|---|
| `GET /unpaid` | `unpaid` | jinka paisa nahi aaya, bina dekhi ko chhod kar |
| `GET /unchecked` | `unchecked` | jinhe kisi ne nahi dekha |
| `GET /calls?before=2026-10-01` | `toCall` | kise call karna, neeche |
| `GET /not-over/200` | `notOver` | har slip, paid ho ya nahi, jo ₹200 se upar nahi; bina rakam wali bhi |

**Call** tab jab paisa nahi aaya, **aur** phone number hai, **aur** rakam ₹500 se upar **ya** `before` se pehle di gayi. Theek ₹500, ya theek `before` par, akele kaafi nahi.

`before` Date hai, `notOver` me `limit` paise me. Har function poore documents ki list deta hai, order koi bhi, ya `[]`.

Farida ki 5 September wali ₹180 slip purani hai, to `/calls?before=2026-10-01` me hai.
