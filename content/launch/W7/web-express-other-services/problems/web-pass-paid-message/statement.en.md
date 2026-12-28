Hyderabad pays for bus passes by phone; the payment company then tells our server. **Write `POST /payments/events` in `payments.js`**, on the router that is there. You may use `express`. `server.js` is ready: it listens on `process.env.PORT`, has `GET /passes/:no`, and lets the checks play the company with `POST /company/send`.

```json
{"id": "evt_501", "type": "pass.paid", "data": {"pass": "HYD-2041", "days": 30}}
```

**Is it from them?** `X-Timestamp` is the time in Unix **seconds**. `X-Signature` is the HMAC SHA-256, in small hex letters, of `<timestamp>.<body>` with the secret `process.env.PAY_SECRET`. The body counts byte for byte as sent, spaces and line breaks too.

- A header is missing, the signature is wrong or of another length, or the time is more than `300` seconds away from `now()` (from `clock.js`, in milliseconds): `401` and `{"error": "Not from the payment company"}`.

**Then do it once.**

- `pass.paid`: `await addDays(pass, days)` from `passes.js`, then `200` and `{"received": true}`.
- Any other `type`: the same answer, no work.
- The company may send an event again, even **at the same moment**. One `id` adds its days once; the answer is always `200`.
- `addDays` is slow and may reject; then no days were added. Answer `500`. The company sends that event again, and then it must work.

Ids may stay in memory. Compare signatures with `timingSafeEqual` from `node:crypto`.
