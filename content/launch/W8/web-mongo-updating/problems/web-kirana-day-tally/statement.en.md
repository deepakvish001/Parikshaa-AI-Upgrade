At closing time Sharma aunty wants one card for the day: how many bills, how much money, the smallest and the biggest bill, and who made the first one. Reading all the bills again each evening takes too long, so the card is kept up to date with every sale.

**Write `addSale(tallies, sale)` in `tally.js`.** `server.js` is ready and calls it for every `POST /sales`.

The collection `tallies` holds **one document for each day**:

| Field | Meaning |
|---|---|
| `_id` | the day, as text: `"2026-11-03"` |
| `bills` | how many sales so far |
| `paise` | their sum |
| `smallest`, `biggest` | the smallest and the biggest `paise` of one sale |
| `openedBy` | who made the first sale of the day; it never changes later |

The function gives back the tally of that day **with the new sale already in it**, and the caller gets it with 200. Two sales on a day that has no tally yet:

```
POST /sales {"day": "2026-11-03", "paise": 8250, "by": "Imran"}
{"_id": "2026-11-03", "bills": 1, "paise": 8250, "smallest": 8250, "biggest": 8250, "openedBy": "Imran"}

POST /sales {"day": "2026-11-03", "paise": 1000, "by": "Sunita"}
{"_id": "2026-11-03", "bills": 2, "paise": 9250, "smallest": 1000, "biggest": 8250, "openedBy": "Imran"}
```

- A sale of 0 paise, a free sample, counts too.
- The shop has several counters. Their sales may come **at the same moment**, also the very first ones of a day. Each gets its 200, and none may be lost.
