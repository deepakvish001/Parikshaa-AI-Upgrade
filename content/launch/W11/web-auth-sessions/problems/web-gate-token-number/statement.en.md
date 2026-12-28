At a society's gate you say your flat's password once and get a token with a number. After that the token is enough. But the numbers are 1, 2, 3, so whoever writes `2` on theirs is taken for the neighbour.

The website does the same: after a login it sends a small text, a **cookie**, and the browser sends it back with every request. Here the cookie `sid` holds the token's number, called the **session id**. **Change `sessions.js` so that nobody can guess an id or make one up.**

- `startSession(flat)` gives a new id, a text, at every login. If a flat logs in twice, both ids work.
- `findSession(id)` gives the flat of that id, or `undefined` if the server never gave it out.
- An id is made from at least 16 random bytes of `node:crypto`, and is at least 22 characters long. `Math.random` is not used.
- The id says nothing about its owner. Only the server knows the flat, in its memory.

Given in `server.js`, where `idLength` is the length of your id:

| Request | Answer |
|---|---|
| `POST /login` with `{"flat": "A-201", "password": "warm rotis in the tin"}` | `200`, and the cookie |
| `GET /me` with the cookie | `200` and `{"name": "Suresh", "flat": "A-201", "idLength": 43}` |
| `GET /me` with no cookie or an unknown id | `401` |

The server uses `express` and `cookie-parser`, and listens on `process.env.PORT`.
