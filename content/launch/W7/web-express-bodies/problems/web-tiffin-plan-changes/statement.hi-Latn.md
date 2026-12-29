**`server.js` me `PUT /plans/:id` theek karo aur `PATCH /plans/:id` likho.** Ye roz ka tiffin plan hai: rotis, chawal ya nahi, aur cook ke liye note. `PUT` poora plan bhejta hai, `PATCH` sirf badlaav. Abhi `PUT` jo aaye wahi save karta hai, `null` rotis ya doosri `id` bhi. `plans.js` badal nahi sakte; uska `fits()` batata hai ki `rotis`, `rice` aur `note` teeno sahi hain ya nahi.

| Field | Sahi values | `PUT` me na ho | `PATCH` me na ho |
|---|---|---|---|
| `rotis` | poora number, `0` ya zyada | `400` | waisa hi |
| `rice` | `true` ya `false` | `400` | waisa hi |
| `note` | koi bhi text, ya `null` yaani note nahi | `null` ho jaaye | waisa hi |

- **Sab sahi:** `200` aur poora plan, jaisa ab hai.
- **Koi value galat:** `400` aur `{"error": "…"}`, words tumhare. Kuch nahi badalta, baaki fields bhi nahi.
- **Is id ka plan nahi:** `404` aur `{"error": "No such plan"}`, body kuch bhi ho.
- `null` bheja field chhoda hua nahi hai. `rotis` aur `rice` ke liye `null` galat hai.
- Body ki baaki har cheez bina error ke chhodo. `id` kabhi nahi badalti.

`PATCH /plans/1` par `{"rotis": 3}` ka jawab:

```json
{"id": 1, "rotis": 3, "rice": true, "note": "Less oil"}
```

App hamesha JSON object bhejta hai.
