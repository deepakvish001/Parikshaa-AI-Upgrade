Jaipur's city buses sell a day pass of 4 rides on the phone, without a login: a cookie remembers it. **Write the three routes in `day-pass.js`.** `server.js` is ready: it reads JSON bodies and listens on `process.env.PORT`.

| Request | Answer |
|---|---|
| `POST /day-pass` with `{"phone": "9829012345"}` | `201`, `{"ridesLeft": 4, "phoneEnds": "2345"}` and the cookie. Not a text of ten digits: `400`, no cookie |
| `GET /day-pass` | `200` and the pass as it is now, in the same shape |
| `POST /day-pass/rides` | One ride is used: `200` and the pass. None left: `409` |

**The cookie** `dayPass` is signed, `HttpOnly`, has `Path=/` and lives one day (`Max-Age=86400`).

- Anyone who holds the phone can read it. The phone number must not be in it.
- An older copy, sent again, brings no ride back.
- No cookie: `401` for both later requests. Unsigned, changed, or its pass unknown: `401` too, and the answer clears it.

**The secrets.** `process.env.COOKIE_SECRETS` holds one or more, newest first, with commas between. Sign with the first. A cookie signed with **any** of them is good; if not with the first, the answer sends it again, signed with the first.

Passes may live in memory. An error's body is `{"error": "..."}`. For tricks with your cookie there is `cookie-desk.js`. You may use `express`, `cookie-parser` and Node's own modules.
