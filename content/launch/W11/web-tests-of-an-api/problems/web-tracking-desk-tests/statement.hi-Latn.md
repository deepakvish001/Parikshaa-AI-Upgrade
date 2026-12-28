Kollam ka tracking desk parcels book karta hai aur batata hai ki wo kahan hain. `app.js` sahi hai. `createApp()` bina parcels wala naya desk deta hai; wo ek Express app hai jo abhi listen nahi kar raha, isliye use tumhara test start karta hai. **`app-test.js` poora karo**: har sahi `app.js` par green, aur inme se koi rule toote to red.

| Request | Status | Jawab |
|---|---|---|
| `POST /parcels`, body `{"to": "Thrissur", "grams": 750}` | 201 | JSON: parcel, jisme `id`, `to`, `grams` aur `status` (yaani `"booked"`) hain. Header `location` me `/parcels/` aur id hai |
| `GET /parcels/:id` | 200 | JSON: wahi parcel, wahi chaar fields |
| `GET /parcels/:id/slip` | 200 | Text: id, ` to ` aur town. `content-type` `text/plain` se shuru hota hai |

**Inka waada nahi hai:** id kaisi dikhti hai (wo ek text hai), ye ki parcel me koi aur field nahi hogi, aur header me `text/plain` ke baad kya aata hai.

- Har server ko koi bhi khaali port lene do, jaise starter karta hai. Port 3000 kisi aur ke paas ho sakta hai.
- **Program ko khud khatam hona chahiye**, 3 second ke andar, test red ho tab bhi. Uske baad `limit.js` use khatam karta hai, aur wo galti gini jaati hai. Jo server ab bhi sun raha hai wo use chalu rakhta hai.

Saare tests green hon to `node --import=./limit.js app-test.js` exit code 0 se khatam hota hai. Checks tumhari file ko `app.js` ki doosri copies ke saath chalate hain: sahi copies, jinme se ek alag tarike se likhi hai, aur aisi copies jinme ek bug hai. `node:test`, `node:assert/strict` aur `fetch` use karo; sirf `express` installed hai.

Example: naye parcel ki id `KLM-1` hai to `location` `/parcels/KLM-1` hai aur uski slip `KLM-1 to Thrissur` hai.
