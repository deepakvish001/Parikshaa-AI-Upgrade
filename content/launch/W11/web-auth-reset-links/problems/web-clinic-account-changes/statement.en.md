**Finish `account.js`: let a logged-in person change the password or email, asking for the password again.** Every other file is given. At `/account/…` the logged-in person is in `req.person`.

| Request | Body | Answer |
|---|---|---|
| `POST /account/password` | `{"oldPassword", "newPassword"}` | `204` |
| `POST /account/email` | `{"password", "email"}` | `202`, JSON of your own |
| `POST /confirm-email` | `{"token"}` | `200` and `{"email": "farida.s@post.example"}` |

**Password.** Wrong old password: `403`. New one under 10 characters, or the same: `400`. After the `204`:

- this person's other sessions have ended; this browser goes on **under a new session id**, and the old id is dead;
- all their open links are dead: resets and email changes.

**Email.** Wrong password: `403`. Else the new address gets the link `<SITE_URL>/confirm-email?token=<token>` (32 random bytes or more), the old one a notice without a link. The email changes **only at `/confirm-email`**, without a login.

- The link works once, for 60 minutes, and a newer request ends it. Else `400`.
- The address belongs to somebody else by then: `409`, nothing changes. `/account/email` does not tell; it answers `202`.
- After the change all their open links are dead; sessions stay.

Missing fields: `400`. Every refusal has the body `{"error": "…"}`.

You may use `express` and `zod`, and `now()` from `bench.js`. `/bench/...` is only for this exercise: it moves the clock and shows the outbox. A real server has nothing like it.
