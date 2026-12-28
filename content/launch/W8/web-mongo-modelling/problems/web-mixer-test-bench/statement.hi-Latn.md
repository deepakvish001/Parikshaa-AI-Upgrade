Theek hua mixer test bench par ghanton chalta hai, aur ek meter **har das second** me uska temperature bhejta hai. Purana program har reading ka ek document likhta hai. Ek bench ke din me 8,640 ho jaate hain, aur din ke ghante dikhane wale page ko sab padhne padte hain.

**`readings.js` dobara likho** taaki `hours` me har bench ke **har ghante ka ek document** ho, aur kahin aur kuch na likha jaaye. `server.js`, `db.js` aur `clock.js` taiyaar hain.

```json
{"_id": "B2 2026-03-04T10", "bench": "B2", "hour": "2026-03-04T10",
 "count": 2, "sum": 125.5, "min": 61.5, "max": 64,
 "readings": [{"at": <date>, "temp": 61.5}, {"at": <date>, "temp": 64}]}
```

| Function | Kaun use karta hai | Kya deta hai |
|---|---|---|
| `addReading({ bench, at, temp })` | `POST /readings` | kuch nahi (server `201` deta hai) |
| `hoursOf(bench, day)` | `GET /benches/B2/hours?day=2026-03-04` | us din ke wo ghante jinme readings hain, sabse pehla pehle; koi na ho to `[]` |
| `oneHour(bench, hour)` | `GET /benches/B2/hours/2026-03-04T10` | wo ghanta apni `readings` ke saath, ya `null` (`404`) |

Jawab me ek ghanta `{"hour": "2026-03-04T10", "count": 2, "average": 62.8, "min": 61.5, "max": 64}` hai. Average ek decimal tak round hota hai. `oneHour` isme `readings` jodta hai, kisi bhi order me.

- `at` text me aata hai, jaise `2026-03-04T10:15:20+05:30`, aur kuch meters doosra zone bhejte hain. `clock.js` ka `hourOf(at)` **shop ki ghadi ka** ghanta deta hai. `at` ko `Date` banakar save karo.
- Reading der se aa sakti hai: wo usi ghante ki hai jisme li gayi thi.
- Ek bench thanda box hai, isliye temperature zero ya usse neeche ho sakta hai.
- Kai readings ek hi pal me aa sakti hain, ghante ki sabse pehli wali bhi.
- Har function **ek chakkar** lagata hai. `GET /meter` usse pehle wali request ke chakkar batata hai.
