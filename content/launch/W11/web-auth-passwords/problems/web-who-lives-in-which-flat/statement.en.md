A stranger tries one email after another at the society's login page. From the answers they learn who lives here, and who has moved out and left a flat empty. **Write `login` in `login.js` so that every failed login looks the same and costs the server the same work.**

`POST /login` takes `{"email": "nafisa@example.com", "password": "three kites over the lake"}`.

| Case | Status | Answer |
|---|---|---|
| Right password | `200` | `{"name": "Nafisa", "flat": "A-103"}` |
| Unknown email | `401` | `{"error": "Wrong email or password"}` |
| Wrong password | `401` | the same |
| `closed` member, even with the right password | `401` | the same |
| Email or password missing, empty or not a text | `400` | `error`: a text of your own |

- **Same work.** Hashing is slow, so its time tells a stranger whether it was done. Every `200` and every `401` does exactly one hash, of cost `COST`.
- `COST` comes from `process.env`. It is `1024` today and will grow, and every hash in `members.json` always has that cost.
- **The log.** Each `401` prints the line `Login failed`. The typed email and password are nowhere in the log.

Given: `findMember(email)` in `members.js`; in `passwords.js`, `await matches(password, hash)` and `await makeHash(password)`, which do one hash each.

To practise, `GET /practice/work` tells what the last login did: `{"hashes": 1, "cost": 1024}`. The server uses `express` and listens on `process.env.PORT`.
