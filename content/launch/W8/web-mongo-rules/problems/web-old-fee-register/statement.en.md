**In `register.js`, write `prepare(db)` and `brokenReceipts(db)`**, which put new rules on a school's fee receipts although many old ones break them. `server.js` is ready.

A good receipt has these four fields. `receiptNo` belongs to one receipt only, and `amount` is whole rupees, 1 or more. The others are texts.

```json
{"_id": 1, "receiptNo": "F-101", "paidOn": "2026-04-06", "cls": "6B", "amount": 1200}
```

**`prepare(db)`** runs at every start:

- **Doubles.** Of all receipts with the same number, the one with the latest `paidOn` stays (no two dates are equal). The others move to the collection `doubles`, with their `_id`.
- **Amounts.** A text of digits and commas, like `"1,200"`, becomes the number. Any other text stays.
- **Rules.** The database refuses a taken number, a new receipt that is not good, and a change that breaks a good one. But an old broken one may be corrected step by step.
- **Again and again.** Another start does no harm. If an earlier one was cut off, a double may be in both collections.

**`brokenReceipts(db)`** resolves to the receipts in `receipts` that are not good now, in any order.

| Request | Answer |
|---|---|
| `POST /receipts` | `201`, number taken `409`, not good `422` |
| `PATCH /receipts/F-101` with `amount`, `cls` or both | `200` or `422` |
| `GET /receipts/broken` | `200` and the numbers: `["F-103"]` |

**Example.** `F-103` has no `cls`, and its amount is `"by cheque"`. Sending only `{"cls": "7A"}` gives `200`, though `F-103` is still broken.
