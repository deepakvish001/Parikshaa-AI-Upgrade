Lahaul aur Spiti ke school meet ke liye joote aur bib phone se mangate hain, aur line kharab hai. Jawab na aaye to phone order dobara bhejta hai, aur store use do baar pack kar deta hai. Isliye ab order ke saath header `Idempotency-Key` aata hai, ek text jo phone har retry me wahi ka wahi bhejta hai. **`server.js` me `POST /orders` poora karo.** `orders.js` aap badal nahi sakte. Server `process.env.PORT` par sunta hai.

Header `X-School` hamesha aata hai. `GET /orders`, yaani is school ke orders, bana hua hai.

| `POST /orders` me | Jawab |
|---|---|
| nayi key | `201` aur naya order |
| isi school ki purani key, **wahi** order | pehla jawab phir se: `201`, wahi body |
| isi school ki purani key, **doosra** order | `422` |
| `Idempotency-Key` nahi | `400` |
| galat order (check bana hua hai) | `400` |

- Naya order sirf nayi key se banta hai.
- Order matlab `item` aur `quantity`, chahe koi bhi pehle likha ho.
- `400` se key kharch nahi hoti: theek kiya hua order usi key ke saath aa sakta hai.
- Do school ittefaaq se ek hi key chun sakte hain. Har ek ko apna order milta hai.
- Wahi order **ek hi pal me** do baar aa sakta hai. Tab bhi order ek hi hai, aur dono ko `201` milta hai.
- Errors `{"error": "..."}` hain, words aapke apne.
- Memory kaafi hai.

**Example.** `POST /orders`, `X-School: kaza`, `Idempotency-Key: kaza-shoes` aur `{"item": "running shoes", "quantity": 12}`: jawab hamesha

```json
{"id": 1, "school": "kaza", "item": "running shoes", "quantity": 12}
```
