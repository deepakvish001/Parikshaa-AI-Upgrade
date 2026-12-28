A society's notice board used to hang behind glass, and only the committee had the keys. On the web everybody has them. Last week somebody took down the notice about the water.

**Write `only` in `only.js`.** `only("secretary", "treasurer")` gives a middleware for people who have one of these roles. `server.js` puts it before three routes already, with the roles of this table:

| Request | Who may | Answer |
|---|---|---|
| `GET /notices` | everybody, also without a login | `200` and the list |
| `POST /notices` with `text` | secretary, treasurer | `201` and the notice |
| `PUT /notices/:id/top` | watchman, secretary, treasurer | `200`; the notice moves to the top |
| `DELETE /notices/:id` | secretary | `204` |

A notice looks like `{"id": 3, "text": "The lift is repaired", "by": "Salim"}`.

- Nobody is logged in: `401`.
- Somebody is logged in, but has none of the roles: `403`.
- Both answers are `{"error": "…"}` in your own words, and the board stays as it was.
- A role must be the same word from start to end. `secretary-helper` is not `secretary`.
- The role is the one in `req.person`. What the sender writes about their role counts for nothing.

`login.js` is given. It sets `req.person` before every route: `{id, flat, name, role}`, or `null` if nobody is logged in. Each person has one role. Packages: `express` and `cookie-parser`. The server listens on `process.env.PORT`.
