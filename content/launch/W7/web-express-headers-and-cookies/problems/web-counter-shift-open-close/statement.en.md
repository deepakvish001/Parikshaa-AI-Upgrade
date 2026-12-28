At the bus pass counter in Indore a clerk opens a shift each morning and closes it before going home. **Write the three routes in `counter.js`**, a router that `server.js` puts at `/counter`. `shifts.js` keeps the open shifts. You cannot change these two.

| Request | Answer |
|---|---|
| `POST /counter/open` with `{"pin": "7305", "clerk": "Asha Patil"}` | `201`, `{"clerk": "Asha Patil"}` and two cookies |
| `GET /counter/shift` | `200` and `{"clerk": "Asha Patil"}`, or `401` without an open shift |
| `POST /counter/close` | `204`: the shift ends, both cookies are cleared. Also if none was open |

- The right pin is in `process.env.COUNTER_PIN`. A wrong one: `401`. A right one, but `clerk` missing or only spaces: `400`. Neither sets a cookie.
- After closing, a kept copy of the cookie, sent again, gets `401`.
- `GET /counter/shift` names the clerk who opened the shift, whatever the cookie `clerkName` says.

**The two cookies**

| | `shift` | `clerkName` |
|---|---|---|
| value | the id from `startShift` | the clerk's name |
| may the page's script read it? | no | yes |

Both live 8 hours, go only to `/counter` and below, and never come with a request from another site (`strict`). If `NODE_ENV` is `production` both go over https alone; otherwise plain http must do.

`GET /last-cookies` shows how your last answer set its cookies. An error's body is `{"error": "..."}`. `server.js` listens on `process.env.PORT`. You may use `express` and `cookie-parser`.
