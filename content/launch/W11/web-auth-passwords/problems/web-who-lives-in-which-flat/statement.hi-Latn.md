Ek ajnabi society ke login page par ek ke baad ek email try karta hai. Jawabon se use pata chal jaata hai ki yahan kaun rehta hai, aur kaun ghar khaali karke ja chuka hai. **`login.js` me `login` aise likho ki har failed login ek jaisa dikhe aur server se barabar kaam karwaye.**

`POST /login` ko milta hai `{"email": "nafisa@example.com", "password": "three kites over the lake"}`.

| Case | Status | Jawab |
|---|---|---|
| Sahi password | `200` | `{"name": "Nafisa", "flat": "A-103"}` |
| Anjaan email | `401` | `{"error": "Wrong email or password"}` |
| Galat password | `401` | wahi |
| `closed` member, chahe password sahi ho | `401` | wahi |
| Email ya password nahi hai, khaali hai ya text nahi hai | `400` | `error`: aapka apna koi text |

- **Barabar kaam.** Hash banana dheema kaam hai, isliye uska waqt ajnabi ko bata deta hai ki wo hua ya nahi. Har `200` aur har `401` me theek ek hash banta hai, `COST` cost ka.
- `COST` `process.env` se aata hai. Aaj wo `1024` hai aur aage badhega, aur `members.json` ke har hash ki cost hamesha wahi hoti hai.
- **Log.** Har `401` par `Login failed` line print hoti hai. Likha gaya email aur password log me kahin nahi hai.

Diya hua hai: `members.js` me `findMember(email)`; `passwords.js` me `await matches(password, hash)` aur `await makeHash(password)`, jo ek-ek hash banate hain.

Practice ke liye `GET /practice/work` batata hai ki pichhle login ne kya kiya: `{"hashes": 1, "cost": 1024}`. Server `express` use karta hai aur `process.env.PORT` par sunta hai.
