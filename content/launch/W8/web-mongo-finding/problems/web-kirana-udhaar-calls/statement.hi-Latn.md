Sharma Kirana Store udhaar par bhi saamaan deta hai, aur har udhaar `slips` me ek document hai:

```json
{ "customer": "Farida", "paise": 18000, "phone": "55500 11111", "givenOn": "a Date", "paidOn": null }
```

- Paisa aa gaya ho to `paidOn` ek Date hai, aur Imran ne dekh liya ho ki **paisa nahi aaya** to `null`. Purani slips jinhe **kisi ne dekha hi nahi**, unme `paidOn` field nahi hota.
- Hamare paas number na ho to `phone` `null` hota hai, ya hota hi nahi.
- Rakam abhi tay na ho to `paise` nahi hota.

**`slips.js` ke chaaron functions likho.** `server.js` taiyaar hai aur inhe call karta hai.

| Address | Function | Kya dhoondhta hai |
|---|---|---|
| `GET /unpaid` | `unpaid` | slips jinka paisa nahi aaya; bina dekhi purani slips nahi |
| `GET /unchecked` | `unchecked` | sirf wo slips jinhe kisi ne nahi dekha |
| `GET /calls?before=2026-10-01` | `toCall` | aaj kise call karna hai, neeche dekho |
| `GET /not-over/200` | `notOver` | har slip, paisa aaya ho ya nahi, jo ₹200 se upar nahi hai; jinki rakam tay nahi wo bhi yahan aati hain |

**Kise call karna hai:** slip ka paisa nahi aaya (jaise `unpaid` me), **aur** hamare paas phone number hai, **aur** rakam ₹500 se upar hai **ya** udhaar poochi gayi date se pehle ka hai. Theek ₹500, ya theek `before` par diya hua udhaar, apne aap me kaafi nahi.

`before` tumhe Date ban kar milta hai, aur `notOver` me `limit` paise ka number hai. Har function poore documents ki list return karta hai, order koi bhi ho, ya `[]`.

Example: Farida ki 5 September wali ₹180 ki slip `/calls?before=2026-10-01` me hai, kyunki wo purani hai.
