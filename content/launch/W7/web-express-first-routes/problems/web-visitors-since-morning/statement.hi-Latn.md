Library ke darwaze par ek ladka har aane wale ke liye button dabata hai. Librarian apni desk se number dekhti hai. **`server.js` poora karo**: dono ek hi address use karte hain, `/visitors`, par do alag method se.

| Request | Kya karta hai | Status | Jawab |
|---|---|---|---|
| `GET /visitors` | sirf dekhta hai | `200` | `{"count": 3}` |
| `POST /visitors` | ek aur visitor ginta hai | `201` | `{"count": 4}`, naya number |

- `app.post(path, (req, res) => ...)` `POST` ka route hai, jaise `app.get` `GET` ka. Dono routes saath-saath rehte hain.
- `res.status(201).json(...)` pehle status set karta hai, phir bhejta hai. `201` ka matlab hai "ban gaya": ek nayi visit ab ginti me hai.
- `POST` me koi body nahi hai. Request khud hi sandesh hai.
- `GET` number ko kabhi nahi badalta, chahe kitni baar poochha jaaye.

**Ginti ek din ki hai.** Server har subah chalu hota hai aur ginti tab `0` se shuru hoti hai. Isliye number sirf program ki memory me rakho: restart ke baad kal ke log usme nahi hone chahiye. Koi file mat likho.

Server `express` use karta hai aur `process.env.PORT` par sunta hai.
