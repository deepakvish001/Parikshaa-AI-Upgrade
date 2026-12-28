Repair shop spare parts bhi bechti hai. Pichhle hafte Meenakshi Iyer ₹755 ka bill lekar wapas aayi, aur screen par usi bill ka ₹815 dikha: beech me ek part mehnga ho gaya tha. **Bill me hamesha wahi naam, daam aur total dikhna chahiye jo use banate waqt the**, part ke saath baad me kuch bhi ho.

**`bills.js` theek karo.** `server.js` aur `db.js` taiyaar hain. Parts `parts` me hain: `{"_id": "CPL-01", "name": "Jar coupler", "price": 45}`, daam poore rupaye me. Bills ko `bills` me rakho, shape jaisa tumhe theek lage.

| Function | Kaun use karta hai | Kya deta hai |
|---|---|---|
| `makeBill({ no, items })` | `POST /bills` | naya bill (`201`), ya `null` agar koi part pata nahi (server `400` deta hai) |
| `readBill(no)` | `GET /bills/B-301` | bill, ya `null` (`404`) |

`PATCH /parts/CPL-01` part ka `price` ya `name` badalta hai, aur taiyaar hai. Is request par

```json
{"no": "B-301", "items": [{"part": "JAR-750", "qty": 1}, {"part": "CPL-01", "qty": 3}]}
```

dono functions yahi dete hain, aur isse zyada kuch nahi:

```json
{"no": "B-301", "total": 755, "lines": [
  {"part": "JAR-750", "name": "Mixer jar 1.5 litre", "price": 620, "qty": 1},
  {"part": "CPL-01", "name": "Jar coupler", "price": 45, "qty": 3}]}
```

- Lines `items` ke order me hoti hain. Ek part do lines par aa sakta hai, aur do par hi rehta hai.
- `items` ke saath bheja gaya price ya name kuch nahi ginta.
- Ek bhi part anjaan ho to kuch bhi save nahi hota.
- Bill banane me database ke **zyada se zyada do chakkar**, padhne me **zyada se zyada ek**. `GET /meter` usse pehle wali request ke chakkar batata hai.
- Koi bill number do baar nahi aata, aur `qty` hamesha 1 ya zyada hoti hai.
