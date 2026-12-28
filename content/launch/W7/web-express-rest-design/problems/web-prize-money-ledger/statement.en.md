Three people wrote the prize money API of a sports meet, one route each: three kinds of names, three ways to write an amount, and an unknown prize answered with `200`. **Rewrite the answers in `server.js`** so that a caller learns one form and knows them all. `ledger.js` gives the clerk's rows from `ledger.json`; you cannot change either. The server listens on `process.env.PORT`.

| Address | `data` in the answer |
|---|---|
| `GET /prizes` | a list of prizes, in the ledger's order |
| `GET /prizes/:id` | one prize: `id`, `athleteName`, `eventName`, `amountPaise`, `givenAt` |
| `GET /payments` | a list of payments, in the ledger's order: `id`, `prizeId`, `amountPaise`, `paidAt` |

- **Good answer:** `200` and `{"data": …}`, with nothing beside `data`. An empty list is `[]`.
- **No such prize, or any other address:** `404` and `{"error": {"code": "not_found", "message": "..."}}`. The message is in your own words.
- **Money** is whole paise, a number, exactly right. The ledger has rupees with at most two decimals: `1250.5`, or text such as `"750"`, `"1,250.50"`, `"1,00,000"`.
- **Times** in the ledger are India time, and the server's clock is not. Send `"2026-11-14 09:30"` as `"2026-11-14T09:30:00+05:30"`. An empty `PaidOn` means not paid yet: `paidAt` is `null`.

**Example.** `GET /prizes/11` gives

```json
{"data": {"id": 11, "athleteName": "Pooja Rathwa", "eventName": "1500 m, girls", "amountPaise": 125050, "givenAt": "2026-11-14T09:30:00+05:30"}}
```
