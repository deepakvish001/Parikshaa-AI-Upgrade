Meet ke results board me search hai, aur log uske address me kuch bhi likh dete hain. `?minAge=12abc` par khaali board aata hai, `?minAge=` par sab log dikhte hain, aur galti koi nahi batata. **`server.js` me `GET /results` theek karo.** Results `results.js` (read-only) me hain.

| Parameter | Kaunse results rahenge | Value |
|---|---|---|
| `minAge` | `age` itni ya zyada | Poora number, sirf digits |
| `maxPoints` | `points` itne ya kam | Poora number, sirf digits |
| `from` | `date` is din ki ya baad ki | Asli din, `YYYY-MM-DD` me |
| `to` | `date` is din ki ya pehle ki | Asli din, `YYYY-MM-DD` me |

- Har parameter chhoda ja sakta hai. Jo bheje gaye, wo saath me kaam karte hain.
- **Jawab:** `200` aur un results ki list jo fit hote hain, `results.js` wale kram me. Kuch fit na ho to `[]`.
- `0` bhi baaki values jaisi ek value hai: `?maxPoints=0` unhe deta hai jinke 0 points hain.

**`400` aur `{"error": "..."}`**, words aapke apne, jab koi parameter

- hai par khaali hai, jaise `?minAge=` ya `?from=`;
- aisa number nahi hai: `12abc`, `1e1`, `-3`, `4.5`;
- is roop me asli din nahi hai: `2026-02-30`, `15-11-2026`;
- do baar aata hai, jaise `?minAge=12&minAge=15`.

Example: `GET /results?minAge=15&to=2026-11-13` par `200` aur ye milta hai

```json
[{"athlete": "Arjun Rawat", "event": "800 m", "age": 16, "points": 0, "date": "2026-11-13"}]
```

Server `process.env.PORT` par sunta hai. Aap `zod` use kar sakte hain.
