Coach apna contact card phone par bharte hain, aur phone apni taraf se space ya capital letter jod deta hai. Isse sahi card bhi mana ho jaate hain, aur jo coach koi box khaali chhode wo card bhej hi nahi paata. **`server.js` me `POST /coaches` theek karo.**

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
