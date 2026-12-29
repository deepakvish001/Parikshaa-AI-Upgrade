**`rules.js` ke teen functions poore karo** taaki `marks` collection khud galat entries mana kare. Teachers ka page aur ek purana import script dono usme likhte hain, aur script ne 100 me se 140 marks save kar diye hain.

Collection `marks` ki ek entry:

```json
{"roll": 14, "subject": "Maths", "marks": 35, "max": 50}
```

**Collection ke rules.** Entry me chaaro fields hote hain:

| Field | Value |
|---|---|
| `roll` | poora number, 1 ya zyada |
| `subject` | `Maths`, `Science`, `Hindi` ya `English` |
| `marks` | poora number, 0 se 100 |
| `max` | poora number, 1 se 100 |

Teen functions:

- `makeRules(db)` har start par chalta hai aur collection ko ye rules deta hai. Collection pehle se hai, aur usme padi purani galat entries rehti hain.
- `checkEntry(entry)` sirf page ke liye hai: jab `marks` `max` se upar ho to `{error, field: "marks"}`, shabd tumhare apne, warna `null`.
- `statusFor(err)`: `422` jab database ne entry ko apne rules se mana kiya, baaki har error ke liye `500`.

`server.js` taiyaar hai:

| Request | Jawab |
|---|---|
| `POST /marks` (page) | `201`, `checkEntry` se `400`, ya `422` |
| `POST /old-import` | `201` ya `422` |
| `PATCH /marks/14/Maths`, body `{"add": 2}` | `200` ya `422` |

**Example.** Import `"marks": 35.5` bhejta hai: `422`, aur kuch save nahi hota.
