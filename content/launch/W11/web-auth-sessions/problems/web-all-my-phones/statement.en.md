Padma sold a phone that was still logged in to the society's app. The buyer reads every notice, even after a password change.

**Finish `phones.js`, so that a person can see where they are logged in, and end it.** The first draft shows the secret id from the cookie in the list. That must never happen.

| Request | Answer |
|---|---|
| `GET /sessions` | `200` and my sessions, the oldest login first |
| `DELETE /sessions/:id` | `204`: this session of mine is over, also the one I am using |
| `POST /sessions/end-others` | `204`: all of mine are over but this one |
| `PUT /password` with `current`, `next` | `204`, or `400` and nothing changes |

One entry of the list has exactly these fields:

```json
{ "id": "…", "device": "Laptop", "lastUsed": "2026-02-02T03:45:00.000Z", "current": true }
```

- `id` is a public one, made as you like. It stays the same while the session lives, and opens nothing when sent as the cookie. `current` is `true` only for the session that asks.
- Nobody can see or end another person's sessions. Their ids get the same answer as an unknown one: `404` and `{"error": "No such session"}`.
- A new password ends all sessions of this person. Only the device that asked goes on, with a new id in its cookie.

`store.js` has the `Map` and `startSession`. `changePassword` does its own checks and promises `true` or `false`.

Packages: `express` and `cookie-parser`. The server listens on `process.env.PORT`.
