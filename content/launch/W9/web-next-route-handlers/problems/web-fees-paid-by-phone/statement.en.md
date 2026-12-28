Members pay their fee by phone. When money has come in, the payment service tells the club's site with a `POST` to `/api/payments`:

```json
{"id": "pay-1", "kind": "paid", "member": "Ritu Bisht", "rupees": 1200}
```

At present the site believes everyone who sends such a message. **Repair `app/api/payments/route.ts`.** The other files are ready.

The service puts a **seal** into the header `x-seal`. It is worked out from the text of the body, **exactly as it was sent**, with every space and line break. `sealOf(text)` in `lib/seal.ts` does the same work on our side.

- The seal is missing or does not fit: `401`, whatever the body is.
- The seal fits, but the body is not a JSON object, or a `paid` message lacks a text `id`, a text `member` or a number `rupees`: `400`.
- A `paid` message is noted with `notePaid`, and the answer is `200`. The first page shows it.
- The service sends a message again when it is not sure that it has arrived. The same `id` is noted **once**, and the answer is `200` each time.
- Any other `kind`, such as `refunded`, is no news for us: `200`, and nothing changes.

The bodies of the answers are yours. To try it, `POST` a text to `/desk/seal`: it gives the seal that the service would send.
