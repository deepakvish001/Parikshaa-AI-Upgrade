A repair shop fills one card for each thing a customer leaves: who, what, its faults, and what came along with it. The old program copied a design with three tables, so one card is spread over **three collections**, and showing it needs three trips to the database.

**Rewrite `store.js`** so that a card is **one document** in `cards`, and nothing is written to any other collection. `server.js` and `db.js` are ready. A document holds just these fields (and its `_id`):

```json
{"no": "K-118", "customer": {"name": "Farida Shaikh", "phone": "9820011223"},
 "gadget": "Philips mixer", "faults": ["Jar leaks", "Burning smell"], "left": ["Big jar"]}
```

| Function | Used by | Gives |
|---|---|---|
| `addCard(card)` | `POST /cards` | the card, as it came |
| `readCard(no)` | `GET /cards/K-118` | the card, or `null` (the server answers `404`) |
| `cardsOf(phone)` | `GET /cards?phone=9820011223` | that customer's cards by `no`, A to Z; `[]` for none |
| `addFault(no, text)` | `POST /cards/K-118/faults` | the card with the new fault last, or `null` |

- An answer never shows `_id`.
- **Each function makes one trip.** `GET /meter` says how many trips the request before it made: `{"trips": 1}`.
- Two people may add a fault to one card at the same moment. Both faults must stay.
- Card numbers are printed on the pad, so none comes twice. A card has at most ten faults.
