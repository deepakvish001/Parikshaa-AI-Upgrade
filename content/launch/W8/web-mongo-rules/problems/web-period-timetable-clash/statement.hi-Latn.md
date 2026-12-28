Do teachers mil kar school ka timetable banate hain, aur wo clashes se bhara hai: pichhle Tuesday ko 9A aur 10B ek hi room ke saamne khade the. Page sab kuch save kar leta hai.

Collection `entries` ka ek document:

```json
{"day": "Mon", "period": 2, "room": "R4", "teacher": "Prabhat Jha", "cls": "9A"}
```

Ek din ke ek period me ek room, ek teacher aur ek class, har ek **ek hi baar** lag sakta hai. Kisi bhi doosre period me, usi din ya kisi aur din, wo phir free hain.

**`timetable.js` poora karo.** `server.js` ye teen functions call karta hai:

- `makeRules(entries)` har start par chalta hai, pehli request se pehle, aisi collection par jisme koi clash nahi.
- `add(entries, entry)` nayi entry save karta hai.
- `move(entries, _id, day, period)` entry ko doosre period me daalta hai.

Kaam ho jaaye to `add` aur `move` `null` par resolve hote hain. Kuch busy hai to kuch nahi badalta, aur wo uske naam par resolve hote hain: `"room"`, `"teacher"` ya `"cls"`. Ek se zyada busy hain to unme se koi bhi sahi hai.

| Request | Ho gaya | Kuch busy hai |
|---|---|---|
| `POST /entries` | `201` | `409` aur `{"error": "…", "taken": "teacher"}` |
| `PATCH /entries/:id` | `200` | wahi |

Ek hi pal me aane wali requests par bhi yahi rules chalte hain.

**Example.** Prabhat Jha Monday ko period 2 me 9A ke saath hain. `{"day": "Mon", "period": 2, "room": "Lab", "teacher": "Prabhat Jha", "cls": "10B"}` par `409` milta hai, `"taken": "teacher"` ke saath. `"period": 3` ke saath `201` milta hai.
