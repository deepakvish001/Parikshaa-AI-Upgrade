Sports meet ka har result ek hi address par aata hai: race, jump aur football match. **`server.js` me `POST /results` poora karo.** `GET /results`, yaani list, taiyaar hai. Server `process.env.PORT` par sunta hai.

Field `kind` batati hai ki body me aur kya hoga, aur jawab ka `summary` kya hoga:

| `kind` | Baaki fields, sab zaroori | `summary` |
|---|---|---|
| `"race"` | `athlete`, `timeMs` | `{"seconds": 12.48}`: `timeMs` ko 1000 se bhaag do |
| `"jump"` | `athlete`, `attempts` | `{"bestCm": 612}`: sabse lambi koshish, sab foul hon to `null` |
| `"match"` | `home`, `away`, `homeGoals`, `awayGoals` | `{"winner": "Kottayam"}`: jeetne wali team ka naam, barabari par `null` |

- `athlete`, `home`, `away`: text, khaali nahi. `timeMs`: poora number, 1 se. Goals: poore number, 0 se.
- `attempts`: 1 se 3 ki list. Har ek centimetre ka poora number hai, 1 se, ya foul ke liye `null`.

**Sab sahi:** `201` aur fields jaise bheji gayi, saath me `id` (1, 2, 3…) aur `summary`:

```json
{"id": 1, "kind": "race", "athlete": "Lalthanpuii", "timeMs": 12480, "summary": {"seconds": 12.48}}
```

**Warna:** `400`, kuch save nahi hota, aur har galat field ek baar, kisi bhi kram me, words aapke apne:

```json
{"errors": [{"field": "timeMs", "message": "Whole milliseconds"}]}
```

- Jo field nahi aayi wo galat hai. Jo field is kind ki hai hi nahi wo bhi, jaise jump me `timeMs`.
- Galat attempts, ek ho ya zyada, ek hi baar `attempts` ke naam se batao.
- `kind` nahi hai ya anjaana hai, ya body hi nahi hai: sirf `kind` batao.

Aap `zod` use kar sakte hain.
