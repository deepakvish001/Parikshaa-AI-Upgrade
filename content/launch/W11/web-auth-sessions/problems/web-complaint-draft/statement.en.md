A housing society has a complaint book on the web. A visitor writes at once and logs in only to send. Now the draft is lost at login. Worse, somebody put their own cookie into a neighbour's browser, waited for the login, and was logged in too.

**Repair `session.js`: the draft stays through the login, and the id does not.** `withSession` gives every visitor a session. The login route calls `logIn` when the password is right; `withSession` does not run for that route.

| Request | Answer |
|---|---|
| `PUT /draft` with `{"text": "…"}` | `200` and the draft |
| `GET /draft` | `200` and `{"text": "The lift stops at 3"}`; the text is `""` when there is none |
| `POST /login` with `flat`, `password` | `200`, or `401` |
| `GET /me` | `200` and `{"flat": "E-102"}`, or `401` |
| `POST /complaints` | `201`: sends the draft |

- Every login gives a new id in the cookie `sid`, and a draft written before it goes along. Without a draft it is `""`.
- If somebody was logged in already, the next person does not get their draft.
- From then on the old id is unknown: `GET /me` answers `401`, and `GET /draft` an empty text.
- Only the server makes ids. A visitor with an unknown id gets a fresh session with a new id.
- A wrong password changes nothing.
- The cookie keeps `HttpOnly`, `Secure`, `SameSite=Lax` and `Path=/`.

Packages: `express` and `cookie-parser`. The server listens on `process.env.PORT`.
