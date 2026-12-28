A society runs its office on the web. Who may do what stands on one sheet, `rules.json`. But the code has old rules of its own, and lets through whatever it does not know. On Sunday a resident cancelled their own dues.

**Write `may` and `guard` in `may.js` anew, so that only the sheet opens a door.**

```json
{"hall:see": "public", "pump:switch": ["watchman"]}
```

A rule is `"public"`, for everybody, also without a login, or a list of roles. Everything else is closed for everybody, the secretary too:

- an action that is not on the sheet, whatever its name is,
- a route without an action,
- a rule of another kind, such as `true`, `null` or `"secretary"` without a list, and an empty list.

`may(person, action)` gives `true` or `false`. `person` is `{id, flat, name, role}`, or `null` if nobody is logged in.

`guard(action)` gives the middleware that `server.js` puts before every route in `doors.js`. There `action` can be missing (`undefined`).

| Case | Answer |
|---|---|
| Allowed | the route runs |
| Not allowed, nobody logged in | `401` |
| Not allowed, logged in | `403` |

Both refusals are `{"error": "…"}` in your own words, and the route does not run. `GET /may/pump:switch` shows your `may`: `200` and `{"may": false}` for a resident.

The office changes the sheet and starts the server again, without touching your code. Packages: `express` and `cookie-parser`. The server listens on `process.env.PORT`.
