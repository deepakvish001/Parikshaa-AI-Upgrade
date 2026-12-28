Ek school ke transport office ke paas buses ki timing ka page hai. Time se search, aur nikalne ka time badalna, abhi kaam nahi karte.

Har bus ek document hai, jiske andar `timing` naam ka object hai. Kuch timings me do times se zyada bhi likha hai, aur inhe alag alag logon ne type kiya hai, isliye fields **hamesha ek hi kram me nahi hain**:

```json
{"_id": "Bus 4", "driver": "Harpreet Gill", "timing": {"leaves": "07:10", "reaches": "07:55"}}
{"_id": "Bus 11", "driver": "Nilima Saikia",
 "timing": {"leaves": "07:25", "reaches": "07:55", "note": "Waits at the level crossing"}}
```

**`buses.js` me do functions poore karo.** `buses` collection hai.

- `busesByTiming(buses, leaves, reaches)`: un documents ki list ka promise jinme theek yahi do times hain, `timing` me aur chahe jo bhi ho.
- `newLeavingTime(buses, no, leaves)`: is bus ka nikalne ka time badalta hai, aur kuch nahi. `true` ka promise, ya `false` ka jab aisi koi bus na ho.

`server.js` inhe call karta hai aur badla nahi ja sakta:

| Request | Jawab |
|---|---|
| `GET /buses?leaves=07:10&reaches=07:55` | `200` aur `{bus, driver, timing}` ki list, kisi bhi kram me, ya `[]` |
| `PUT /buses/Bus%2011/leaves`, body `{"leaves": "07:20"}` | `200` aur `{bus, driver, timing}`, jaisa ab hai |
| yahi request, par aisi bus ke liye jo hai hi nahi | `404`, aur koi nayi bus nahi banti |

Agar bus ka time pehle se yahi hai, tab bhi jawab `200` hai.

**Example.** Upar wale `PUT` ke baad Bus 11 `07:20` par nikalti hai, aur uske `reaches` aur `note` waise hi rehte hain.
