**`timetable.js` poora karo** taaki school timetable me kabhi clash na ho. Abhi page sab save kar leta hai, ek hi time par ek room me do classes bhi.

Collection `entries` ka ek document:

```json
{"day": "Mon", "period": 2, "room": "R4", "teacher": "Prabhat Jha", "cls": "9A"}
```

Ek din ke ek period me ek room, ek teacher aur ek class, har ek **ek hi baar** lag sakta hai. Kisi bhi doosre period me, usi din ya kisi aur din, wo phir free hain.

`server.js` ye teen functions call karta hai:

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
