Ek volunteer library ke liye chhota app bana raha hai. App ek program hai, isliye "3 books" jaisa vaakya uske kaam ka nahi: use **JSON** chahiye. **`server.js` poora karo** taaki teeno address jawab me data hi dein.

Data `data.js` me hai, jise aap badal nahi sakte. Usme array `shelf`, object `timings` aur array `newBooks` hain. Librarian ye file badalta rehta hai, isliye jo usme hai wahi bhejo, books dobara type mat karo.

| Request | Jawab, status `200` |
|---|---|
| `GET /shelf` | array `shelf` |
| `GET /timings` | object `timings` |
| `GET /new-books` | array `newBooks` |

`GET /timings` ka aaj ka jawab:

```json
{"opens": "08:00", "closes": "20:00", "closedOn": "Monday"}
```

- `res.json(value)` array ya object ko JSON bana kar bhejta hai. Starter me jahan `res.send` hai, wahan ise use karo.
- Har jawab ka content type `application/json` hota hai.
- **Khaali array bhi sahi jawab hai.** Is hafte koi nayi book nahi aayi, isliye `GET /new-books` ka jawab `[]` aur status `200` hai, `404` nahi. Khaali shelf ke liye bhi yahi baat hai.

Server `express` use karta hai aur `process.env.PORT` par sunta hai.
