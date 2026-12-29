**`server.js` me `POST /coaches` theek karo**, jo coach ka contact card save karta hai. Abhi sahi card bhi space ya capital letter ke chakkar me mana ho jaata hai, aur box khaali chhodne wala coach card bhej hi nahi sakta.

Pehle saaf karo: `name`, `email`, `sport` aur `assistant` ke dono siron ke space hatao, aur `email` aur `sport` ko small letters me badlo. **Uske baad** check karo, aur saaf kiya hua hi save karo.

| Field | Niyam |
|---|---|
| `name` | Ek text, khaali nahi |
| `email` | Ek email: ek `@`, uske baad kahin ek dot, andar koi space nahi |
| `sport` | `athletics`, `kabaddi` ya `kho-kho` |
| `phone` | Bilkul 10 digits ka text. Chhod sakte hain; tab saved card me `phone` hota hi nahi. `null` galat hai |
| `assistant` | Ek naam, ya "koi nahi" ke liye `null`. Bhejna zaroori hai |
| `language` | `hi` ya `en`. Na bheji to `hi` ban jaati hai |

- **Sahi card:** `201` aur saved card.
- **Galat card, ya body hi nahi:** `400` aur `{"error": "..."}`.
- **Saaf kiye hue email ka card pehle se hai:** `409` aur `{"error": "..."}`.

Mana kiya hua card save nahi hota. Error ke words aapke apne hain.

Example:

```json
{"name": "Savita More", "email": " Savita.More@satara.example.in", "sport": "Kho-Kho", "assistant": null}
```

aise save hota hai:

```json
{"name": "Savita More", "email": "savita.more@satara.example.in", "sport": "kho-kho", "assistant": null, "language": "hi"}
```

`GET /coaches` ready hai. Server `process.env.PORT` par sunta hai. Aap `zod` use kar sakte hain.
