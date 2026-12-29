**Repair `reset.js`, which lets a person who forgot the password choose a new one through an emailed link.** It works, but it is careless with accounts. Every other file is given.

| Request | Body | Answer |
|---|---|---|
| `POST /forgot` | `{"email"}` | `202` and the JSON below |
| `POST /reset` | `{"token", "password"}` | `204`, no cookie |

```json
{"message": "If this email is with us, a letter is on its way."}
```

- An unknown email gets **the same status and body**, but no letter. An `email` that is not a text: `400`.
- The link is `<SITE_URL>/reset?token=<token>`, the token has at least 32 random bytes, as now.
- `saveLink` writes to `links.json`. The token itself must not be in that file, only its SHA-256.
- A link works once and for 15 minutes: after 14 min 59 s it still does, after 15 min 0 s it does not.
- A used, late, unknown or missing token: `400`.
- A password under 10 characters, missing or not a text: `400`, and **the link stays good**.
- Each `400` has the body `{"error": "…"}`, in your own words.
- A reset logs nobody in.

You may use `express` and `zod`, and `now()` from `bench.js` instead of `Date.now()`. `/bench/...` is only for this exercise: it moves the clock and shows the outbox. A real server has nothing like it.
