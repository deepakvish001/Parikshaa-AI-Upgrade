Har team ke liye school ek slip bhejta hai. Slip galat ho to API ek baar me ek hi galti batati hai, isliye slow internet wala school wahi slip chaar baar bhejta hai. **`server.js` me `POST /teams` poora karo**: ek hi jawab me har galat field ka naam aana chahiye.

| Field | Niyam |
|---|---|
| `school` | Kam se kam 3 characters ka text |
| `code` | Bilkul 4 capital letters ka text, A se Z |
| `players` | 5 se 15 tak ka poora number |
| `captain` | Ek text, khaali nahi |

- **Sahi slip:** `201` aur saved team, jaisi `register.js` ka `add(slip)` lautata hai.
- **Galat slip:** kuch save mat karo aur `400` do, jisme `error` ek text ho aur `fields` ek object:
  - `fields` me **bilkul wahi naam hon jo galat hain**. Sahi field wahan ho hi nahi.
  - Har naam ke saath **ek hi text**, chahe field ne do niyam tode hon.
  - Jo field nahi bheji gayi wo galat hai. Body hi na ho to chaaron galat hain.

Example: `school` me `"GH"` hai, `players` me `3`, baaki sab sahi:

```json
{
  "error": "Please mend the slip",
  "fields": {
    "school": "At least 3 characters",
    "players": "A team has 5 to 15 players"
  }
}
```

Saare texts aapke apne honge. Starter ke niyam sahi hain, aur `GET /teams` ready hai. Server `process.env.PORT` par sunta hai. Aap `zod` use kar sakte hain.
