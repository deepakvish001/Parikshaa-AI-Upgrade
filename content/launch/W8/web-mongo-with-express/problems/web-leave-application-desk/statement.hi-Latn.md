Interview, 30 minute. **`server.js` me API likho** jahan students leave apply karte hain aur teachers faisla karte hain. Starter `process.env.PORT` par sunta hai aur usme MongoDB collection `leaves` hai, jahan sab kuch rakha jaata hai.

List ke siwa har `200` aur `201` ka jawab application hai, jaisi wo ab hai. `roll` poora number hai, `from` aur `to` isi roop me din hain, `from` `to` ke baad nahi, aur `state` `waiting`, `granted` ya `refused` hai:

```json
{"id": "66c000000000000000000001", "roll": 27, "from": "2026-07-14",
 "to": "2026-07-16", "reason": "Sister's wedding", "state": "waiting"}
```

| Request | Jawab |
|---|---|
| `POST /leaves`, saath me `roll`, `from`, `to`, `reason` | `201`, header `Location: /leaves/<id>` |
| `GET /leaves/:id` | `200` |
| `GET /leaves?state=waiting&roll=27&after=<id>` | `200`, `{"items": […], "next": …}` |
| `PATCH /leaves/:id`, saath me `to`, `reason` ya dono | `200` |
| `POST /leaves/:id/decision`, saath me `{"decision": "granted"}` ya `"refused"` | `200` |
| `DELETE /leaves/:id` | `204`, koi body nahi |

- **Nayi:** `waiting`, chahe koi bhi `state` bheja gaya ho.
- **List:** sabse nayi pehle (sabse bada `_id`), ek baar me paanch; teeno parts optional hain. Aage aur hain to `next` page ki aakhri id hai, warna `null`; wahi `after` ban kar wapas aati hai.
- **`409`:** pehle faisle ke baad `PATCH` ya decision. Ek hi pal me kai teachers hon to ek ko `200` milta hai.
- **Delete ki gayi:** har route ke liye gayab, par document `leaves` me rehta hai.
- **`404`:** aisi koi application nahi.
- **`400`:** value nahi hai ya galat hai, khaali text, tooti hui id ya JSON, koi aur `state`.

Har error `{"error": "…"}` hai.
