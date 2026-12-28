Three pages of a housing society belong to one flat: its name plate, its dues, and a button that opens the main door. For the demo everybody was the first person in the records. **Write `needPerson` in `who.js`.** It runs before all three routes, finds out who sent the request, and stops everybody who is not logged in.

| Request | Answer |
|---|---|
| `GET /my/flat` | `200` and `{"flat": "D-204", "name": "Zoya"}` |
| `GET /my/dues` | `200` and `{"flat": "D-204", "due": 2400}` |
| `POST /my/door` | `200`, and the door opens |

- Logged in: put what `findPerson` gives into `req.person` and go on.
- No cookie, a broken one or an unknown id: `401` with exactly `{"error": "Please log in"}`. The route must not run: the door stays shut.
- The person comes from the records at **every** request. A new name or flat shows at once.
- A person removed from the records gets the same `401`, and their session leaves `sessions`.
- Many people ask at once. Each sees only their own flat.

Given: `sessions`, a `Map` from the id in the cookie `sid` to the person's id, and `await findPerson(personId)`, which takes 30 ms and gives `{id, name, flat}` or `null`. `POST /login` works. Paths under `/practice` change or remove a person, and count sessions and door openings.

Packages: `express`, and `cookie-parser` for `req.cookies`. The server listens on `process.env.PORT`.
