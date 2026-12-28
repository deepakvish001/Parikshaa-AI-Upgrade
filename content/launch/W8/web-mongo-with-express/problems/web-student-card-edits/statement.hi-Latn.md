Parents student ka card theek kar sakte hain: naya phone, doosra bus stop. Pichhle hafte ek parent ne saath me `feesPaid: true` bhi bhej diya, aur wo save ho gaya. Aur jab ek student ne school chhoda, to card hi mit gaya, jabki office ko wo ab bhi chahiye.

`students.js` me ek document dikhaya gaya hai. Student hamesha `{"id", "name", "cls", "phone", "stop", "house"}` ban kar jaata hai, jaisa starter karta hai. **`students.js` ke routes theek karo:**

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

Aisa koi student nahi: `404`. `400` aur `404` ki body `{"error": "…"}` hai, shabd aapke apne.

**Example.** `{"stop": "Lake Road", "feesPaid": true}` par `200`. Stop naya hai, `feesPaid` pehle jaisa.
