Customer ke roz ke plan me likha hota hai: kitni roti, chawal ya nahi, aur cook ke liye ek note. App me "My plan" poora plan `PUT` se bhejta hai; chhote buttons, jaise "ek roti kam", sirf badlaav bhejte hain, `PATCH` se. Par `PATCH` abhi hai hi nahi, aur `PUT` jo aaye wahi likh leta hai, `null` rotis ya koi doosra `id` bhi.

**`server.js` me `PUT /plans/:id` theek karo aur `PATCH /plans/:id` likho.** `plans.js` badla nahi ja sakta; uska `fits()` batata hai ki `rotis`, `rice` aur `note` teeno sahi hain ya nahi.

| Field | Sahi values | `PUT` me na ho | `PATCH` me na ho |
|---|---|---|---|
| `rotis` | poora number, `0` ya zyada | `400` | waisa hi rahe |
| `rice` | `true` ya `false` | `400` | waisa hi rahe |
| `note` | koi bhi text, ya `null` yaani note nahi | `null` ho jaaye | waisa hi rahe |

- **Sab sahi:** `200` aur poora plan, jaisa wo ab hai.
- **Koi value sahi nahi:** `400` aur `{"error": "…"}`, shabd aapke apne. Kuch nahi badalta, us request ke baaki fields bhi nahi.
- **Ye id kisi plan ka nahi:** `404` aur `{"error": "No such plan"}`, body me chahe kuch bhi ho.
- `null` bheja hua field chhoda hua field nahi hai. `rotis` aur `rice` ke liye `null` sahi nahi.
- Body ki baaki har cheez chhod do, bina error ke. `id` kabhi nahi badalta.

**Example.** `PATCH /plans/1` par `{"rotis": 3}` bhejne ka jawab:

```json
{"id": 1, "rotis": 3, "rice": true, "note": "Less oil"}
```

App hamesha ek JSON object bhejta hai.
