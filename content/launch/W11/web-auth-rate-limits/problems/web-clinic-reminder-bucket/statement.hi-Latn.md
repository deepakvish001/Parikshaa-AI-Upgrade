Clinic ki branches patients ko SMS se yaad dilati hain. Pichle hafte ek branch ne ek saath 300 bhej diye, aur SMS company ne clinic ko block kar diya. **`reminders.js` me `sendReminders` poora karo**, har branch ke liye ek **bucket** (balti) ke saath.

- Usme zyada se zyada 10 reminders aate hain, aur shuru me wo bhara hota hai. Jab tak bhara nahi hai, har 6 seconds me ek wapas aata hai.
- `n` ka batch `n` leta hai, aur agar kam hain to **kuch bhi nahi**.
- 3 seconds aur phir 3 aur milkar ek wapas laate hain, beech me kisi ne poocha ho tab bhi.
- Do batches ek hi pal me aa sakte hain.

**`POST /reminders`** `{"appointments": [101, 102, 103]}`, header `Authorization: Key station-road`:

| Case | Jawab |
|---|---|
| Bucket me kaafi hain | `202` `{"sent": 3, "left": 7}`, `send()` se bheje gaye |
| Abhi kam hain | `429` `{"error": "…", "left": 2}` aur `Retry-After` |
| List nahi, khaali list, ya 10 se zyada | `400` `{"error": "…"}`; kuch nahi liya jaata |

`left` matlab bucket me abhi kitne poore reminders hain. `Retry-After` wo seconds hain (poore, upar round) jinke baad **isi** batch ke liye kaafi honge. Example: bucket khaali hone ke 12 seconds baad 2 wapas aa gaye, aur 3 ke batch ko `Retry-After: 6` milta hai.

`error` ke words aapke. `who.js` branch ko `req.branch` me rakhta hai. `now()` use karo, `Date.now()` nahi, aur koi timer nahi. `/bench/...` sirf is exercise ke liye hai: wo ghadi aage karta hai aur outbox dikhata hai. Asli server me aisa kuch nahi hota. Server `process.env.PORT` par sunta hai.
