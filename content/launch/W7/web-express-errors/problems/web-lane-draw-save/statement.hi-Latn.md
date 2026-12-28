Sports meet ka office har heat ki lanes ka draw nikaalta hai aur use ek book me save karta hai. Kal do draws ko `201` jawab mila par wo book me the hi nahi, aur thodi der baad poora server band pada tha. **`server.js` theek karo.** Book, yaani `book.js`, ko aap badal nahi sakte. Server `process.env.PORT` par sunta hai.

`saveDraw(draw)` ek promise deta hai. Kabhi-kabhi book **mana kar deti hai**: tab promise reject hota hai. Yahan usme do heats ki jagah hai (`BOOK_ROOM`), isliye teesri ko mana ho jaata hai. Jo heat book me pehle se hai, use naya draw hamesha mil sakta hai.

| Request | Body | Save hua | Mana hua |
|---|---|---|---|
| `POST /draws` | ek draw | `201` aur draw | `500` |
| `POST /sessions` | draws ki list | `201` aur `{"saved": 2}`, yaani kitne | `500` |

- `201` ka matlab: draw **ab book me hai**. Theek agla `GET /draws/:heat`, jo ready hai, use paata hai.
- `500` ke saath `{"error": "Something went wrong"}` jaata hai, jo `server.js` ka aakhri function pehle se bhejta hai.
- List ke kisi bhi draw ko book mana kare, to jawab `500`. Baaki draws save hue hon ya nahi, dono chalega.
- Mana hone ke baad bhi server chalta rehta hai.

Aapko bheji gayi body hamesha sahi hoti hai.

**Example.** `POST /draws`, body

```json
{"heat": "200m-girls-1", "bibs": [118, 204, 131]}
```

ka jawab `201` aur wahi draw.
