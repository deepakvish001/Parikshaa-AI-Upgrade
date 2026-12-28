Ghanti baj chuki hai, aur school ke gate par kai monitors khade hain, har ek ke paas phone hai. Har late student ke liye unme se koi ek class ka button dabata hai. Ek document ek din hai:

```json
{"_id": "2026-07-14", "rows": [{"cls": "7B", "late": 3}, {"cls": "6A", "late": 1}]}
```

**`register.js` me teenon functions poore karo.** `days` collection hai.

| Function | Kya karta hai | Kiska promise |
|---|---|---|
| `oneMore(days, date, cls)` | is class me ek aur; abhi row nahi hai to 1 ke saath nayi row | `true`; `false`: aisa din nahi |
| `oneLess(days, date, cls)` | ek wapas leta hai; zero par poori row hat jaati hai | `true`; `false`: aisa din nahi ya row nahi |
| `lateIn(days, date, cls)` | sirf padhta hai | number, row nahi to 0; `null`: aisa din nahi |

- Jab har press ka jawab aa chuka ho, tab ek class ki zyada se zyada ek row hoti hai, aur koi row 1 se neeche nahi hoti.
- Kai log ek hi pal me dabate hain, us class ke liye bhi jiski row abhi nahi hai. **Har press gina jaata hai, aur koi mana nahi hota.** Nayi class ke das press se 10 wali ek hi row banti hai.
- Row me 3 hain aur paanch log ek saath ek ek wapas lete hain: teen ka kaam hota hai, do ko `false` milta hai.
- Anjaan din kabhi banaya nahi jaata.

`server.js` inhe call karta hai aur badla nahi ja sakta:

| Request | Jawab |
|---|---|
| `POST /days/2026-07-14/late/7B` | `204`: ek aur |
| `DELETE /days/2026-07-14/late/7B` | `204`: ek kam |
| `GET /days/2026-07-14/late/7B` | `200` aur `{"cls": "7B", "late": 3}` |
| `GET /days/2026-07-14` | `200` aur rows, kisi bhi kram me |

`false` aur `null` ka jawab `404` banta hai.
