**`wishes.js` me `handle(req, res)` likho**: wo library ki nayi kitaabon ki wishes leta aur dikhata hai. Read-only `server.js` `process.env.PORT` par sunta hai, inhi do requests ke liye use call karta hai, baaki ka jawab khud deta hai.

**`GET /wishes`**: `200` aur saari wishes ki list, sabse purani pehle, shuru me `[]`.

**`POST /wishes`**, body `{"title": "Train to Kanpur", "author": "Imran Qureshi"}` ke saath:

| Body | Status | Jawab |
|---|---|---|
| sahi wish | `201` | `{"id": 1, "title": "Train to Kanpur", "author": "Imran Qureshi"}` |
| **500 bytes** se lamba | `413` | `{"error": "..."}` |
| JSON nahi, ya wish nahi | `400` | `{"error": "..."}` |

- Id 1, 2, 3… chalte hain. Ek variable kaafi hai. Error ke words tumhare.
- Wish me `title` aur `author` non-empty text hote hain. `null`, list ya number JSON hai, wish nahi.
- Theek 500 bytes chalte hain. Bhejne wala body ki lambai na bataye tab bhi chale, aur use `413` sach me mile.
- Saare jawab `application/json` hain; server chalta rehta hai.

`req` ek stream hai: `for await (const piece of req)` uske tukde deta hai, har ek `Buffer`. Line dheemi hai (`slow-line.js`, read-only): ek tukde me max 5 bytes. Hindi ke title poore pahunchne chahiye.
