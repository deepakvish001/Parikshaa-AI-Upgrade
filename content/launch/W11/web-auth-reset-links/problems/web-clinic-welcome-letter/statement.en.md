The Neem Tree Clinic lets new patients sign up on its site. A letter with a link proves that the email is really theirs, and only then may they book. The app runs, but its letters are easy to misuse. **Repair `patients.js`**; every other file is given.

| Request | Body | Answer |
|---|---|---|
| `POST /patients` | `{"name", "email"}` | `201` and the patient, not yet confirmed; one letter goes out |
| `GET /confirm?token=…` | | `200` and the page `confirm.html`; **nothing changes** |
| `POST /confirm` | `{"token"}` | `200` and `{"id": 1, "confirmed": true}` |
| `POST /bookings` | `{"patientId", "slot"}` | `201` and the booking; `403` if that patient has not confirmed, `404` if there is no such patient |

- The link is `<SITE_URL>/confirm?token=<token>`. `SITE_URL` is in `process.env`, with no `/` at its end. The link must lead to our site, whatever the request says.
- The token is at least 32 random bytes from `node:crypto`, written as hex or base64url. Nobody can guess it, and no answer shows it.
- A token confirms its own patient, once. If it is used, unknown or missing: `400`.
- Every refusal has the body `{"error": "…"}`, in your own words.

Example: `POST /patients` with `{"name": "Kavita Rao", "email": "kavita@post.example"}` answers

```json
{"id": 1, "name": "Kavita Rao", "email": "kavita@post.example", "confirmed": false}
```

`/bench/outbox` is only for this exercise: it shows the letters that would have been sent. A real server has nothing like it.
