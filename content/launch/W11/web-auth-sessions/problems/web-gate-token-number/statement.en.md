At a society's gate you say your password once and get a numbered token. Then the token is enough. But the numbers are 1, 2, 3, so whoever writes `2` passes for the neighbour.

The website does the same: after a login it sends a small text, a **cookie**, and the browser sends it back with every request. The cookie `sid` holds the number, called the **session id**. **Change `sessions.js` so that nobody can guess an id or make one up.**

- `startSession(flat)` gives a new text id at every login. Two logins of one flat both work.
- `findSession(id)` gives the flat of that id, or `undefined` if the server never gave it out.
- An id is made from at least 16 random bytes of `node:crypto`, not with `Math.random`, and has 22 or more characters.
- No two ids look alike, not even across a restart. `POST /practice/compare` counts in how many of 100 places they hold the same letter: under 50 is right.
- An id says nothing about its owner.

`server.js` is given:

| Request | Answer |
|---|---|
| `POST /login` with `{"flat": "A-201", "password": "warm rotis in the tin"}` | `200`, and the cookie |
| `GET /me` with the cookie | `200` and `{"name": "Suresh", "flat": "A-201", "idLength": 43}` |
| `GET /me` with no cookie or an unknown id | `401` |

Packages: `express`, `cookie-parser`. The server listens on `process.env.PORT`.
