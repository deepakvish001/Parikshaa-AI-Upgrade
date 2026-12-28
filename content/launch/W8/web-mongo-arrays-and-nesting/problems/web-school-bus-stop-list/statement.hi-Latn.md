Har naye term se pehle school buses ke stops badalte hain: nayi colony ko stop chahiye, koi pul band hai. Office ke page ke buttons abhi kuch nahi karte.

Har route ek document hai, aur uske stops **naamon ki list** hain, usi kram me jisme bus wahan pahunchti hai:

```json
{"_id": "Route 2", "stops": ["School", "Rice Mill", "Old Bridge", "Hanuman Mandir"]}
```

**`routes.js` me teen functions poore karo.** `routes` collection hai. Har function `true` ka promise return karta hai, ya `false` ka jab aisa koi route na ho.

- `addStops(routes, id, stops)`: ye stops aakhir me jodta hai; kai naye hon to wahan unka kram kuch bhi ho sakta hai. Jo stop pehle se hai wo apni jagah par rehta hai aur dobara nahi judta.
- `removeStop(routes, id, stop)`: is naam ka stop nikaalta hai.
- `cutEnd(routes, id, end)`: `end` agar `"first"` hai to pehla stop hataata hai, `"last"` hai to aakhri.

`server.js` inhe call karta hai aur badla nahi ja sakta:

| Request | Body |
|---|---|
| `POST /routes/Route%202/stops` | `{"stops": ["Rice Mill", "Water Tank"]}` |
| `DELETE /routes/Route%202/stops/Old%20Bridge` | |
| `POST /routes/Route%202/cut` | `{"end": "last"}` |

Jawab `200` aur `{route, stops}` hai, jaise wo ab hain, ya anjaan route ke liye `404`. Route maujood ho par badalna kuch na ho, tab bhi `200`.

**Example.** Pehli request ke baad `Water Tank` aakhri stop hai, aur `Rice Mill` ab bhi doosra.
