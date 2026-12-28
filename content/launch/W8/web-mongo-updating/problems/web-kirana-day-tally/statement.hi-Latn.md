Dukaan band karte waqt Sharma aunty ko din ka ek card chahiye: kitne bill bane, kitna paisa aaya, sabse chhota aur sabse bada bill, aur pehla bill kisne banaya. Har shaam saare bill dobara padhne me bahut time lagta hai, isliye card har sale ke saath update hota rehta hai.

**`tally.js` me `addSale(tallies, sale)` likho.** `server.js` taiyaar hai aur har `POST /sales` par ise bulata hai.

Collection `tallies` me **har din ka ek document** hota hai:

| Field | Matlab |
|---|---|
| `_id` | din, text ki tarah: `"2026-11-03"` |
| `bills` | ab tak kitni sales |
| `paise` | unka jod |
| `smallest`, `biggest` | ek sale ke sabse kam aur sabse zyada `paise` |
| `openedBy` | din ki pehli sale kisne ki; ye baad me kabhi nahi badalta |

Function us din ki tally lautata hai **jisme nayi sale jud chuki ho**, aur bhejne wale ko wahi 200 ke saath milti hai. Aise din par do sales jiski tally abhi nahi bani:

```
POST /sales {"day": "2026-11-03", "paise": 8250, "by": "Imran"}
{"_id": "2026-11-03", "bills": 1, "paise": 8250, "smallest": 8250, "biggest": 8250, "openedBy": "Imran"}

POST /sales {"day": "2026-11-03", "paise": 1000, "by": "Sunita"}
{"_id": "2026-11-03", "bills": 2, "paise": 9250, "smallest": 1000, "biggest": 8250, "openedBy": "Imran"}
```

- 0 paise ki sale, yaani free sample, bhi gini jaati hai.
- Dukaan me kai counter hain. Unki sales **ek hi pal me** aa sakti hain, din ki sabse pehli wali bhi. Har ek ko apna 200 milta hai, aur koi sale khoni nahi chahiye.
