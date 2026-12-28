Clinic ki site ke ab hamare proxy ke peeche **do servers** hain, aur ek database. **`gate.js` me `gate(rule)` likho**, har route se pehle wala middleware. Rules `rules.js` me hain:

| Route | Ek clock minute me | Ek caller matlab |
|---|---|---|
| `POST /login` | 5 | ek address |
| `GET /slots` | 10 | signed in ho to vyakti, warna address |
| `POST /bookings` | 3 | ek vyakti, address koi bhi ho |

- Isse zyada: `429`, `{"error": "…"}` (words aapke), aur `Retry-After`: ghadi ke agle minute tak ke poore seconds, upar round kiye hue.
- **Dono servers milkar ginte hain**, ek hi pal ki requests bhi. `db.js` saajha aur dheema database hai: `get`, `set`, `add`. `gate.js` ke variables saajhe nahi hain.
- Har route ki apni ginti hai.
- Rows apne minute ke saath khatam hoti hain: `endsAt` wahi pal hai, milliseconds me.

**Address.** `PROXIES` batata hai ki aage hamare kitne proxies hain. Har ek, jis address se use call aayi, use `X-Forwarded-For` ke **daayein** kinare par jodta hai. `1` ho to aakhiri address caller ka hai, `2` ho to aakhiri se pehle wala. Usse baayein jo bhi hai wo caller ne likha hai. `0` ho, ya header na ho, to `req.socket.remoteAddress` lo.

Example, `PROXIES=1`: `X-Forwarded-For: 192.0.2.4, 203.0.113.7` wali request `203.0.113.7` se aayi hai.

`req.person` signed-in vyakti hai, ya `undefined`. `now()` use karo, `Date.now()` nahi. `/bench/...` aur header `x-bench-server` (`one` ya `two`) sirf is exercise ke liye hain: wo ghadi aage karte hain, rows ginte hain aur server chunte hain. Asli server me aisa kuch nahi hota.
