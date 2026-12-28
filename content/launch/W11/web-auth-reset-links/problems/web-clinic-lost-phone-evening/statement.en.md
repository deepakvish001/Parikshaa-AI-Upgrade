Farida left her phone in an auto, with the clinic's page logged in. She resets her password at the desk computer. The new one works, but the phone still shows every appointment. **Repair `reset.js`**; every other file is given. `store.js` is slow, like a busy database.

| Request | Body | Answer |
|---|---|---|
| `POST /forgot` | `{"email"}` | `202`, the same for every email, as now |
| `POST /reset` | `{"token", "password"}` | `204`, or `400` and `{"error": "…"}` |

- When the `204` arrives, **every session of that person has ended**, also in the browser that sent the reset. Nobody else is logged out.
- A new link ends the same person's older one. Other people's links stay good.
- A link works once, also when the same link comes several times **at the same moment**: one request gets `204`, the others `400`.
- A refused reset ends no session.
- As now: a link is good for 15 minutes, and a password under 10 characters gets `400` and leaves the link good.

Example: Farida is logged in on the phone and at the desk. After her reset, `GET /me` (given) answers `401` to both, and she logs in with the new password.

You may use `express` and `zod`, and `now()` from `bench.js`. `/bench/...` is only for this exercise: it moves the clock and shows the outbox. A real server has nothing like it.
