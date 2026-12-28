Seller ek form bharte hain, cover ke scan ke saath, aur chahein to back ka bhi. Pehla version sab maan leta hai aur files bikhri chhod deta hai. **`form.js` naye sire se likho:** uska default export `POST /listings` ka jawab deta hai.

Baaki sab diya hua aur read-only hai. `req.body` me poore form ke bytes hain (`multipart/form-data`). `disk.js` ke `save` aur `remove`, `kinds.js` ka `kindOf`, `listings.js` ka `add` aur `settings.js` ka `LIMIT` wahi karte hain jo unke comments kehte hain.

Fields hain `title` (text, sirf space nahi), `price` (sirf digits), `cover` (file) aur `back` (file, na ho to bhi chalega). Jo file kisi ne chuni nahi, use browser **bina naam aur bina bytes** ki file ki tarah bhejta hai: wo gayab maani jaati hai.

| Kya galat hai | Jawab |
|---|---|
| form ki tarah padha nahi jaata | `400` `{"error": "Not a form"}` |
| field gayab hai ya upar jaisa nahi, file ki jagah text ya text ki jagah file bhi | `400` `{"error": "Bad field", "field": "title"}` |
| file me `LIMIT` se zyada bytes hain | `413` `{"error": "Too big", "field": "back"}` |
| `kindOf` uske bytes nahi pehchaanta | `415` `{"error": "Not a scan", "field": "back"}` |
| `add` code `STALL_FULL` throw karta hai | `409` `{"error": "The stall is full"}` |
| `save` ya `add` ka koi aur error | `500` `{"error": "Not saved"}` |

Fields ko upar wale order me dekho aur pehle galat field ka naam do; file me pehle size, phir kind.

Warna `201` aur jo `add` wapas deta hai:

```json
{"id": 1, "title": "Rail exam guide", "price": 120,
 "cover": {"file": "…", "label": "front.gif", "type": "image/gif", "bytes": 12},
 "back": null}
```

- `file` disk par naam hai. Use aap banate ho, har scan ke liye naya. Caller ka file naam sirf `label` hai.
- **Sab ya kuch nahi:** kisi bhi inkaar ya error ke baad, jab jawab nikle, is form ki koi file folder me na ho, aur baad me bhi na aaye.

Server `process.env.PORT` par sunta hai. Aap `express` aur jo Node me pehle se hai, wo import kar sakte ho.
