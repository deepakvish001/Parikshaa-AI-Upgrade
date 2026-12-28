Sports meet ka bada scoreboard apne numbers ek chhoti API se maangta hai. Jab koi sheet padhi nahi jaati, to board ko Express ka apna HTML error page milta hai, aur ek baar to error ke andar ke words poore ground ne padh liye. **`server.js` theek karo**, taaki har gadbad par ek hi chhota JSON jawab jaaye.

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
