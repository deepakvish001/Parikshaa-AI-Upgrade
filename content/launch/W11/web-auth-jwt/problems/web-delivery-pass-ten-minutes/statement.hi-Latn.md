Ek housing society ke gate par delivery laane wale har person ke phone par ek pass aata hai, aur lift use padhti hai. Pichhle hafte koi January ke pass se upar chala gaya. **`pass.js` ko aise badlo ki pass das minute chale, usse zyada nahi.**

`givePass` pass banata hai, `checkPass` sahi pass ke andar ki cheezein deta hai, ya ek error. `server.js` dono ko use karta hai:

| Request | Jawab |
|---|---|
| `POST /deliveries`, saath me `flat`, `from` | `201` aur `{"pass": "…"}` |
| `POST /lift`, `Authorization: Bearer <pass>` ke saath | `200` aur `{"open": true, "flat": "B-204", "from": "Milk booth"}`, ya `401` |

Subah nau baje diye gaye pass ka payload bilkul yeh hai. `iat` matlab kab diya gaya, `exp` matlab kab khatam hoga, dono 1970 se gine hue **poore seconds** me:

```json
{"flat": "B-204", "from": "Milk booth", "iat": 1770003000, "exp": 1770003600}
```

- Time hamesha `clock.js` ka `now()` hai, milliseconds me, computer ki apni ghadi kabhi nahi. `POST /practice/clock` par `{"minutes": 5, "seconds": 30}` bhejne se wo aage badhta hai.
- `exp` se ek second pehle tak pass lift kholta hai. Theek `exp` par wo khatam hai.
- Faisla pass ke andar ka `exp` karta hai: office isse chhote aur lambe pass bhi sign karta hai.
- Hamne sign kiya hai, par time khatam: `401` aur `{"error": "expired"}`.
- Pass nahi hai, toota hai, kisi anjaan ne sign kiya hai (late ho ya na ho), ya usme `exp` hai hi nahi: `401` aur `{"error": "invalid"}`.

Packages: `express`, `jsonwebtoken`. Secret `process.env.PASS_SECRET` me hai. Server `process.env.PORT` par sunta hai.
