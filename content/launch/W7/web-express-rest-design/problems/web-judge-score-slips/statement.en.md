**Finish `POST /rounds/:id/slips` in `server.js`**, where judges send scores, so that the status tells a judge what to do: log in, correct the score or go to another ground. Today every fault says "Slip not accepted". `judges.js` and `rounds.js` cannot be changed. The server listens on `process.env.PORT`.

The judge sends `Authorization: Bearer <token>` and the body `{"score": 8.5}`. A good slip is saved: `201` and the slip. A bad one may have several faults. Look in this order and answer the **first** that fits:

| | Status | When |
|---|---|---|
| 1 | `401` | no token, or one that no judge has |
| 2 | `404` | no such round |
| 3 | `403` | the round is of another event than the judge's |
| 4 | `400` | no body, broken JSON, or `score` is missing or not a number (`"8.5"` is text) |
| 5 | `422` | `score` breaks the rule: `0` to the round's `max`, both allowed, in half points |
| 6 | `409` | this judge has a slip for this round already |

- So no token is `401`, even with a broken body.
- Every error is `{"error": "..."}`, in your own words.
- A refused slip is not saved.
- Each judge of the event may send one slip for a round.

**Example.** `POST /rounds/mk-1/slips` with the token `mk-red-61` and `{"score": 8.5}` gives `201` and

```json
{"round": "mk-1", "judge": "Sunanda Patil", "score": 8.5}
```
