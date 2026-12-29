**Scoreboard API ka `server.js` theek karo** taaki har galti ka ek chhota JSON jawab aaye. Abhi sheet padhi na jaaye to caller ko Express ka HTML error page milta hai, error ke andar ke words ke saath.

| Address | Sheet | Sheet padhi ja sake to |
|---|---|---|
| `GET /match` | `sheets/match.json` | `200` aur sheet |
| `GET /medals` | `sheets/medals.json` | `200` aur sheet |
| `GET /next` | `sheets/next.json` | `200` aur sheet |

- **Sheet padhi na ja sake**, teeno me se kisi bhi address par: `500` aur bilkul ye

```json
{"error": "Something went wrong"}
```

- Ek gadbad ke baad bhi baaki address chalte rehte hain.
- Jo address API me hai hi nahi, jaise `/weather`, uska jawab `404` hi rehta hai.

`sheets.js` ka `readSheet(name, done)` sheet padhta hai. Na padh paaye to `done(error)` call karta hai, warna `done(null, sheet)`. Ise aur sheets ko aap badal nahi sakte.

**Example.** `sheets/next.json` save hote-hote beech me kat gayi thi. Isliye `GET /next` ko `500` aur upar wala JSON dena hai, aur `GET /match` ab bhi `200` aur match deta hai.

Ek saathi ne kaam shuru kiya tha: errors ka jawab dene wala hissa pehle se hai, par us tak kuch pahunchta nahi. Server `process.env.PORT` par sunta hai.
