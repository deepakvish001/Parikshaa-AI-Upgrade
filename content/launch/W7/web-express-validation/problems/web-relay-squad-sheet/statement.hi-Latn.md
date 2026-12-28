Schools apne relay squad ki sheet meet office ko bhejte hain, haath se type karke ya apne software se. **`server.js` me `POST /squads` poora karo.** `GET /squads`, yaani saved squads ki list, taiyaar hai. Server `process.env.PORT` par sunta hai.

```json
{"school": "Hill View School", "runners": [{"name": "Devika", "bib": 41}, {"name": "Fathima", "bib": 42}, {"name": "Merin", "bib": 43}, {"name": "Sneha", "bib": 44}]}
```

- `school`, `name`: text, khaali nahi. `bib`: poora number, 1 se 999.
- `runners`: 4 se 6 runners. Koi bib do baar nahi aata.
- Jo field sheet me hoti hi nahi, wo galti hai. Runner ke andar aisi field chalegi: sirf `name` aur `bib` save karo.

**Sab sahi:** `201` aur `{"id": 1, "school": …, "runners": […]}`. Id 1, 2, 3… chalte hain.

**Kuch bhi galat:** `400`, kuch save nahi hota, aur **har** galat jagah ek baar batai jaati hai, kisi bhi kram me, words aapke apne:

```json
{"errors": [{"at": "runners[2].bib", "message": "A bib is a whole number"}]}
```

| Galti | `at` |
|---|---|
| field galat hai ya hai hi nahi | `school`, `runners`, `runners[0].name` |
| runners kam ya zyada | `runners` |
| runner jo object nahi hai | `runners[1]` |
| bib jo list me pehle aa chuka hai | baad wala: `runners[3].bib` |
| field jo sheet me hoti hi nahi | uska naam: `coachName` |
| body nahi hai, ya body ek list hai | `body` |

Agar sheet me aur bhi galtiyan hain, to do baar aaya bib agli koshish me bataya ja sakta hai. Aap `zod` use kar sakte hain.
