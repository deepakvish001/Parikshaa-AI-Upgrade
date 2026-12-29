`students.js` ek document dikhata hai. **School ke student cards ke routes `students.js` me theek karo.** Aaj parent ka `feesPaid: true` save ho gaya, aur school chhodne wale ka card mit gaya jabki office ko chahiye. Student hamesha `{"id", "name", "cls", "phone", "stop", "house"}` jaisa bheja jaata hai, starter ki tarah.

| Request | Jawab |
|---|---|
| `GET /students` | `200` aur saare students, kisi bhi kram me |
| `GET /students/:id` | `200` aur wo student |
| `PATCH /students/:id` | `200` aur student jaisa ab hai |
| `DELETE /students/:id` | `204`, koi body nahi |

**PATCH**
- Sirf `phone`, `stop` aur `house` badal sakte hain. Body ka har doosra field chhod diya jaata hai: kabhi likha nahi jaata, aur error bhi nahi.
- Jo field bheja nahi gaya, wo jaisa tha waisa rehta hai.
- `phone`, `stop` ya `house` text nahi hai, ya khaali text hai: `400`, aur kuch nahi badalta.
- Teeno me se ek bhi nahi bheja, ya body hi nahi hai: `400`.

**DELETE**
- Document collection me hi rehta hai, bas ek naya field `leftOn` judta hai: ek `Date`, abhi ka samay.
- Jis student me `leftOn` hai, wo chaaron routes ke liye ab hai hi nahi.

Aisa koi student nahi: `404`. `400` aur `404` ki body `{"error": "…"}` hai, shabd tumhare apne.

**Example.** `{"stop": "Lake Road", "feesPaid": true}` par `200`. Stop naya hai, `feesPaid` pehle jaisa.
