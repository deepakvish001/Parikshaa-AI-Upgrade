**Repair `app/api/payments/route.ts`, which today believes anyone who sends a payment message.** The payment service tells the site with a `POST` to `/api/payments`:

```json
{"id": "pay-1", "kind": "paid", "member": "Ritu Bisht", "rupees": 1200}
```

The other files are ready. The service puts a **seal** (a signature) into the header `x-seal`. It is worked out from the text of the body, **exactly as sent**, with every space and line break. `sealOf(text)` in `lib/seal.ts` does the same on our side.

- The seal is missing or does not fit: `401`, whatever the body is.
- The seal fits, but the body is not a JSON object, or a `paid` message lacks a text `id`, a text `member` or a number `rupees`: `400`.
- A `paid` message is noted with `notePaid`, and the answer is `200`. The first page shows it.
- The service resends a message when unsure it arrived. The same `id` is noted **once**, and the answer is `200` each time.
- Any other `kind`, such as `refunded`, is no news for us: `200`, and nothing changes.

The bodies of the answers are yours. To try it, `POST` a text to `/desk/seal`: it gives the seal the service would send.
