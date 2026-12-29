Cards MongoDB me hain; `db.js` collection deta hai aur ek document dikhata hai. **`server.js` ka route safe banao**, jahan parents roll number aur secret code se report card kholte hain. Aaj kisi ne bina code ke card khol liya, aur database ke error parents ke phone par dikhte hain.

`POST /report-cards/open`, body `{"roll": 14, "code": "mango-tree"}`

| Case | Status | Body |
|---|---|---|
| `roll` number nahi hai ya `code` text nahi hai, ya dono me se ek nahi bheja, ya body hi nahi hai | `400` | `{"error": "…"}` |
| Is roll number ka koi card nahi | `401` | `{"error": "…"}` |
| Is roll number ke liye code galat hai | `401` | bilkul upar wala hi |
| Dono sahi hain | `200` | `{"roll", "name", "cls", "marks"}`, aur kuch nahi |
| Database error deta hai | `500` | theek `{"error": "Something went wrong"}` |

- Jahan `…` hai, wahan shabd tumhare apne hain. Quotes me `"14"` text hai.
- Har baar card khulne par uska `opened` 1 se badhta hai. `400` aur `401` par database me kuch nahi badalta.
- `500` par asli error, apne message ke saath, sirf server ke log me jaata hai. Server chalta rehta hai.

**Example.** Ek purane card par kisi ne `opened: "many"` likh diya tha. Database usme 1 jod nahi sakta, isliye sahi code par bhi ye card `500` deta hai.
