**Write `POST /reminders` in `server.js`**: it sends a bus pass reminder through an SMS company, retrying safely. It listens on `process.env.PORT`; you may use `express`. Given: `SMS_URL` from `sms-company.js`, `pause(ms)` from `pause.js`.

We get `{"to": "9847001101", "text": "Your pass ends on 31 Dec"}`, always complete. Send that JSON to `POST {SMS_URL}/messages` with an `Idempotency-Key` header, a text you make for this reminder. **The company sends one SMS for each key.**

| The company | Again? | Our answer |
|---|---|---|
| `201` `{"id": "sms-1"}` | no | `201` `{"id": "sms-1", "tries": 1}` |
| `429`, `503`, or the line breaks | yes | after the third try `502` `{"error": "The SMS company does not answer", "tries": 3}` |
| `400`, a bad number | no | `400` `{"error": "The SMS company refuses this", "tries": 1}` |
| any other status | no | the same `502`, with the true `tries` |

- **Three tries at most.** Before the second try `await pause(200)`, before the third `await pause(400)`. If the last answer had a `Retry-After` header (whole seconds), pause that long instead, at most `5000` ms. No pause after the last try.
- The line may break **after** the SMS went out: one reminder stays one SMS.
- Two requests are two reminders, even with equal words.
