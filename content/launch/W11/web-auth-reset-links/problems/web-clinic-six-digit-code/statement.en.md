In the clinic's waiting room stands a tablet. A patient types a phone number, gets six digits by SMS, and is signed in. A code is short, so it needs strict rules, and today it has none. **Repair `codes.js`**; every other file is given.

| Request | Body | Answer |
|---|---|---|
| `POST /codes` | `{"phone"}` | `202` and the JSON below, for every phone |
| `POST /sign-in` | `{"phone", "code"}` | `200` and `{"name": "Kavita Rao"}`, with a session cookie; else `401` |

```json
{"message": "If this phone is with us, a code is on its way."}
```

- An unknown phone gets the same answer, but no SMS.
- The code is `randomBelow(1000000)` from `dice.js`, always written with six digits: 42 is `"000042"`, and `"42"` is wrong.
- It works for 10 minutes (after 9 min 59 s yes, after 10 min 0 s no) and signs in once.
- After **5 wrong tries** it is dead: then even the right code gets `401`. Tries at the same moment count too, each one.
- A new code ends the older one and starts with no tries.
- A code works only with the phone it was sent to.
- `phone` or `code` missing or not a text: `400`. Every `400` and `401` has the body `{"error": "…"}`.

You may use `express` and `zod`, and `now()` from `bench.js` instead of `Date.now()`. `/bench/...` is only for this exercise: it moves the clock and shows the outbox. A real server has nothing like it.
