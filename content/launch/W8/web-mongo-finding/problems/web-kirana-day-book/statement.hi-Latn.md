Har shaam Sharma aunty day book kholti hain: aaj kya bika? Har bikri `sales` me ek document hai, jisme `item`, `paise`, `phone` aur ek Date, `at`, hai. Date ek pal hai, poori duniya me wahi ek; par dukaan ka din **India** ka din hai.

**`day-book.js` me `salesOfDay(sales, day)` likho.** `day` ek text hai, jaise `"2026-11-03"`. `server.js` taiyaar hai aur `GET /sales?day=2026-11-03` par ise call karta hai.

- Din India ki aadhi raat se shuru hota hai, `2026-11-03T00:00:00+05:30`. Theek us pal ki bikri isi din ki hai.
- Din India ki agli aadhi raat tak chalta hai. Theek agli aadhi raat ki bikri agle din ki hai, aur usse aadha second pehle wali abhi isi din ki.
- Mahine ya saal ke aakhri din par bhi yahi hota hai.
- Ek list return karo, order koi bhi ho, jisme har bikri ke **sirf** `item`, `paise` aur `at` hon: na `_id`, na `phone`. Cursor ka method `project` database ko batata hai ki kaunse fields bhejne hain.
- Jis din koi bikri nahi, uska jawab `[]` hai.

Jo `day` koi date hi nahi, jaise `2026-13-40`, wo tum tak aata hi nahi: `server.js` uska jawab `400` se deta hai.

Example: 3 November ko India ke time se raat 00:15 par ek bread biki. `GET /sales?day=2026-11-03` ka jawab

```json
[{ "item": "Bread", "paise": 4500, "at": "2026-11-02T18:45:00.000Z" }]
```

`Z` wala time wahi pal hai, UTC me likha hua.
