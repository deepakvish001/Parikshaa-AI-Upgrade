Ek sports meet me purana stopwatch box lanes ka time naapta hai. Uska software, `stopwatch.js`, promises se pehle ke zamane ka hai, aur ek dheeli cable poora server band karne ke liye kaafi hai. **`server.js` me `GET /lanes/:lane` theek karo aur `GET /lanes` likho.** `stopwatch.js` ko aap badal nahi sakte, na `lanes.json` me rakhe uske data ko. Server `process.env.PORT` par sunta hai.

`stopwatch.js` se milta hai:

- `lanes`: lanes ke number, yahan `[1, 2, 3, 4, 5]`.
- `read(lane, done)`: thodi der baad `done(error)` ya `done(null, text)` call karta hai. Jis ghadi ka button atak jaata hai wo `done` ko **do baar** call karti hai, wahi khabar lekar. Sirf pehli call maani jaati hai.
- `toMs(text)`: `"12.48"` ban jaata hai `12480`. Text time na ho, jaise `"--.--"`, to throw karta hai.

| Request | Jawab |
|---|---|
| `GET /lanes/1` | `200` aur `{"lane": 1, "timeMs": 12480}` |
| box error bataye, ya uska text time na ho | `502` |
| lane jo `lanes` me nahi hai, jaise `/lanes/9` ya `/lanes/abc` | `404` |
| `GET /lanes` | `200` aur saari lanes ki list, `lanes` ke kram me |

- `502` aur `404` ke saath `{"error": "..."}` jaata hai, words aapke apne.
- List me jis lane ka time nahi hai uska `null` hota hai, aur baaki lanes ka time bana rehta hai: `{"lane": 4, "timeMs": null}`.
- Box kuch bhi kare, server chalta rehta hai.
