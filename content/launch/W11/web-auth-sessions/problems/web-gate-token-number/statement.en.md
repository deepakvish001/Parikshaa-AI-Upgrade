**Change `sessions.js` so that nobody can guess a session id or make one up.** After a login the server sends a **cookie** `sid` with the **session id**, and the browser sends it back with every request. Today the ids are 1, 2, 3, so whoever writes `2` passes for the neighbour.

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
