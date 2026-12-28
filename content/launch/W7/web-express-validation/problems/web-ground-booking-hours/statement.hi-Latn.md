Teams sports meet ke liye practice grounds book karti hain. Aaj har field akeli dekhi jaati hai, isliye booking shuru hone se pehle khatam bhi ho sakti hai. **`server.js` me `POST /bookings` poora karo.** `GET /bookings`, yaani list, taiyaar hai. Server `process.env.PORT` par sunta hai.

```json
{"ground": "Lake Ground", "start": "2026-11-14T09:00:00+05:30", "end": "2026-11-14T11:00:00+05:30", "minPlayers": 8, "maxPlayers": 22}
```

| Field | Niyam | Galti kahan batani hai |
|---|---|---|
| `ground` | text, khaali nahi | `ground` |
| `start`, `end` | upar wale form me date, time aur zone; zone `Z` ya `+05:30` jaisa, kabhi gayab nahi | wahi field |
| `end` | `start` ke baad, zyada se zyada 3 ghante baad | `end` |
| `minPlayers`, `maxPlayers` | poore number, 1 se | wahi field |
| `maxPlayers` | `minPlayers` se kam nahi | `maxPlayers` |

- Dono time ke **zone alag** ho sakte hain. Booking aadhi raat ke paar ja sakti hai.
- Do fields ke beech ka niyam tab dekha jaata hai jab **dono** apne aap me sahi hon, chahe koi teesri field galat ho.

**Sab sahi:** `201` aur booking apni `id` ke saath (1, 2, 3…). Dono time `toISOString()` wale form me save hote hain aur jawab me aate hain: `"start": "2026-11-14T03:30:00.000Z"`.

**Warna:** `400`, kuch save nahi hota, aur saari galtiyan kisi bhi kram me, har field ek baar, words aapke apne:

```json
{"errors": [{"field": "end", "message": "The end must be after the start"}]}
```

Body ho hi nahi to use `{}` maano. Ground khaali hai ya nahi, ye aapka kaam nahi. Aap `zod` use kar sakte hain.
