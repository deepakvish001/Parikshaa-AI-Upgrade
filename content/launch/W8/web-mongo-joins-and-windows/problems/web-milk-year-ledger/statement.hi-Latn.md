Panchganga milk cooperative ka hisaab ka saal April se March tak chalta hai. Saal band hone par ledger me har mahine ka ek page banta hai. Pours collection `pours` me hain; `at` ek `Date` hai:

```js
{ litres: 6.5, at: new Date("2026-05-04T06:10:00+05:30") }
```

**`reports.js` me `closeYear(db, year)` poora karo.** Ye collection `ledger` me likhta hai. `year` ek number hai: `2026` matlab April 2026 se March 2027. In baarah mahinon me se **har ek** ke liye baad me ek document hona chahiye:

| Field | |
|---|---|
| `_id` | mahina, `"2026-04"` se `"2027-03"` tak |
| `litres` | us mahine ke saare litres, doodh na aaya ho to `0` |
| `total` | April ki shuruaat se us mahine ke ant tak ke saare litres |

Pour us mahine ka hai jo India ki ghadi dikhati hai (UTC se 5 ghante 30 minute aage).

Routes `server.js` me hain aur wo tay hai. **`POST /ledger/2026`** aapka function chalata hai, phir `200` ke saath us saal ke pages bhejta hai, jaise wo ab `ledger` me hain, April pehle. List aise shuru hoti hai:

```json
[
  { "_id": "2026-04", "litres": 0, "total": 0 },
  { "_id": "2026-05", "litres": 16.5, "total": 16.5 },
  { "_id": "2026-06", "litres": 0, "total": 16.5 }
]
```

Saal aksar dobara band hota hai, kyunki koi bhoola hua pour mil gaya ya koi galat pour kaat diya gaya:

- Pages phir bhi baarah hi hain, ab naye numbers ke saath.
- `PUT /ledger/2026-05/signature` se accountant page par sign karta hai: usme field `signedBy` aa jaati hai. Saal dobara band hone par signature bana rehta hai.
- Doosre saalon ke pages jaise hain waise hi rehte hain.
