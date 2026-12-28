A tablet lies in the guard room of a housing society. One morning Dorji went home and forgot to log out. Hours later a visitor picked it up and read who is inside. Only the cookie has an end, and a copied one does not obey it.

**Change `session.js` so that the server itself ends every session.** Whichever limit comes first ends it:

| Login | Without use | In any case | Cookie `sid` |
|---|---|---|---|
| Normal | 30 minutes | 12 hours | no `Max-Age`, no `Expires` |
| `"remember": true` | 7 days | 30 days | `Max-Age=2592000` (30 days) |

- Every request that is let in counts as use. The first limit then starts again from zero, the second never does.
- Exactly at the limit it is over: it lives after 29 minutes, not after 30.
- An ended session never lives again. When its id next comes, it leaves `sessions`.
- Each login has its own times, also two of one guard.
- The cookie keeps `HttpOnly`, `Secure`, `SameSite=Lax` and `Path=/`.

`POST /login` calls `startSession`, and `GET /inside` calls `findSession`. A living session gets `200` and `{"guard": "Dorji", "inside": ["Plumber for B-302", "Milk van"]}`, any other `401`.

The time is `now()` from `clock.js`. `POST /practice/clock` with `{"minutes": 29}` moves it. With `"times": 24` too, it does so 24 times and uses your session after each.

Packages: `express` and `cookie-parser`. The server listens on `process.env.PORT`.
