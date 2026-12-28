In a society office one computer stands on the notice desk, and everybody posts notices from it. Gurleen logged out and went home. Someone had copied the cookie earlier, and that evening a notice went up in Gurleen's name.

**Finish `desk.js`, so that logging out truly ends the login.** Logging in works already, but its cookie is not protected yet.

| Request | Body | Answer |
|---|---|---|
| `POST /desk/login` | `flat`, `password` | `200` and the person, or `401` |
| `POST /desk/logout` | | `204`, always |
| `GET /me` | | `200` and the person, or `401` |
| `POST /notices` | `text` | `201`, or `401` |

A person looks like `{"flat": "A-302", "name": "Gurleen"}`.

- Login sends the cookie `sid` with `HttpOnly`, `Secure`, `SameSite=Lax` and `Path=/`, and with no `Domain`.
- After logout the browser no longer has the cookie: it is removed, not only emptied. `GET /practice/cookies` lists the names of the cookies a request brought.
- After logout the old id is worth nothing. A copy of the cookie gets `401`.
- Only this one login ends. Other people stay logged in, and so does the same person on another device.
- Logout answers `204` also when nobody is logged in, or when the id is unknown.

`sessions.js` gives you `sessions`, a `Map` from the id to the flat. `server.js` reads it at every request. Packages: `express` and `cookie-parser`, which fills `req.cookies`. The server listens on `process.env.PORT`.
