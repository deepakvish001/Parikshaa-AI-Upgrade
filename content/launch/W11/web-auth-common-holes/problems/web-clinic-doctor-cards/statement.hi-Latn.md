Clinic ka web page is API se doctors ki list leta hai. Page naam aur room dikhata hai, isliye kisi ne dhyaan nahi diya ki jawab me poora record hai, salary bhi. Aur kuch fail ho, to error ajnabiyon ko clinic ke andar ki baatein bata deta hai. **`app.js` theek karo**; baaki files di hui hain.

**Bahar kya jaata hai**

| Request | Jawab |
|---|---|
| `GET /doctors` | `200`, cards ki list |
| `GET /doctors/:id` | `200`, ek card |
| `POST /doctors/:id/bookings` `{"slot": "11:00"}` | `201`, `{"slot": "11:00", "doctor": <card>}` |
| `GET /me` | `200`, us doctor ki profile jiski key bheji gayi |

**Card** me theek yahi fields hain, agle mahine `doctors.json` me naye fields aane par bhi:

```json
{"id": 1, "name": "Dr Meera Nair", "speciality": "Children",
 "languages": ["Hindi", "Malayalam"], "room": {"number": "4", "floor": 1}}
```

**Profile** yahi card hai, saath me `phone` aur `email`.

**Jab kuch galat ho**

- 400 se 499 tak ke status wala error poochne wale ke liye hai. Uska status wahi rehta hai, aur body sirf `{"error": "<its message>"}` hai.
- Baaki har error: `500` aur `{"error": "Something went wrong", "ref": "<ref>"}`. `ref` ek text hai, har galti ke liye naya. Log me ye `ref` aur asli message hona chahiye. Aisi galti dekhni ho to server `DB=down` ke saath chalao.

Kisi jawab me header `X-Powered-By` nahi hota. Aap `express` aur `zod` use kar sakte hain.
