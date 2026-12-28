Readers nayi kitaabon ki apni wishes library ko bhejte hain, gaon se, ek dheemi line par. **`wishes.js` me `handle(req, res)` likho**. Read-only `server.js` `process.env.PORT` par sunta hai aur use neeche ki do requests ke liye call karta hai; baaki sab requests ka jawab wo khud deta hai.

**`GET /wishes`**: `200` aur saari wishes ki list, sabse purani pehle, shuru me `[]`.

**`POST /wishes`**, body `{"title": "Train to Kanpur", "author": "Imran Qureshi"}` ke saath:

| Body | Status | Jawab |
|---|---|---|
| sahi wish | `201` | `{"id": 1, "title": "Train to Kanpur", "author": "Imran Qureshi"}` |
| **500 bytes** se lamba | `413` | `{"error": "..."}` |
| JSON nahi, ya wish nahi | `400` | `{"error": "..."}` |

- Id 1, 2, 3… chalte hain. Wishes ek variable me reh sakti hain. Error ke words aapke apne hain.
- Wish me `title` aur `author` dono text hote hain, aur khaali nahi. `null`, list ya number JSON to hai, par wish nahi.
- Poore 500 bytes ab bhi theek hain. Bhejne wale ke liye body ki lambai batana zaroori nahi, aur use `413` sach me milna chahiye.
- Saare jawab `application/json` hain, aur har ek ke baad server chalta rehta hai.

**Body kaise aata hai.** `req` ek stream hai: `for await (const piece of req)` uske tukde deta hai, har ek `Buffer`. Is line par (`slow-line.js`, read-only) ek tukde me zyada se zyada 5 bytes hote hain. Hindi ke title poore pahunchne chahiye.
