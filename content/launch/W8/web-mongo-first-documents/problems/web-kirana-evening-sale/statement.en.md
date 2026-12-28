In the evening the counter of Sharma Kirana Store hands over each sale as a JSON file, like the ready `sale.json`:

```json
{"item": "Basmati rice", "kg": 1.5, "rupees": "82.10", "at": "2026-11-03T18:40:00+05:30", "phone": null}
```

**Finish `sell.js`**, so that `node sell.js sale.json` puts one document into the collection `sales` and prints `Saved Basmati rice`. The document must have the right types:

| Field | Kept as | Here |
|---|---|---|
| `item` | text, as it came | `"Basmati rice"` |
| `kg` | number, as it came | `1.5` |
| `paise` | whole number | `8210` |
| `at` | a date: JavaScript's `Date` is kept as MongoDB's own date type | 6:40 in the evening, Indian time |
| `phone` | see below | `null` |

`rupees` is always text with at most two decimals, such as `"40"` or `"19.99"`. `"19.99"` is exactly `1999` paise. The document has no field `rupees`.

The file's `phone` comes in one of three ways, and the shop wants to tell them apart later:

- text: keep it as it came;
- `null`: the customer said "I have no phone". Keep `null`;
- not in the file: nobody asked. Then the document has **no field** `phone` either. Watch out: the MongoDB package saves a field whose value is `undefined` as `null`.

There are no other fields, except the `_id` that MongoDB adds.
