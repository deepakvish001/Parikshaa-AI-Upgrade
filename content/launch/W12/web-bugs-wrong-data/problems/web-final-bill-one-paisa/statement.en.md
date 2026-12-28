> **From: Rashid Khan, the bride's uncle, bill 108**
>
> The bill is ₹1,00,000.00, shared by three families. Your three slips say ₹33,333.33 each. That makes ₹99,999.99, and your cashier will not close a bill with one paisa open!
>
> The bill also says "Paneer Tikka". You renamed that dish "Paneer Angara" in October, and your kitchen sheet has the new name. My guests will ask where the tikka is. The price is the one we agreed on, please leave it.

> **From: Shabnam, office**
>
> While we are at it: for Saxena, bill 109, I typed diesel for ₹1,050.10 and the bill said ₹1,050.09. I have taken it off again. ₹5,000 for a band was right.

**Find out why and repair it.** All amounts in answers are whole paise.

| Request | Answer |
|---|---|
| `GET /api/bookings/108/bill` | `200` and `{"no", "family", "date", "lines", "extras", "total", "slips"}`, with lines `{"name", "plates", "rate", "paise"}`, extras `{"name", "paise"}` and slips `{"family", "paise"}` |
| `POST /api/bookings/109/extras` with `{"name": "Diesel", "rupees": "1050.10"}` | `201` and the new bill |
| `GET /api/bookings/108/kitchen` | `200` and a list of `{"name", "plates"}` |
| `GET /api/bookings?dish=angara` | `200` and `[{"no", "family", "date"}, …]`, by date: bookings with a dish whose name has this in it, in any case |
| `PATCH /api/menu/paneer` with `{"name": "…"}` | `200` and the dish |

- The slips always add up to the total. No two differ by more than one paisa, and the first families pay the extra ones.
- Everywhere, also in the search, a dish has its present name on the menu. If it is no longer there, it keeps the name in the booking.
- The rate stays as agreed.
- `rupees` has at most two decimals, else `400`. Unknown booking or dish: `404`. Refusals have an `error`.

The server listens on `process.env.PORT`; database: `process.env.MONGO_URL`; packages: `express`, `mongodb`.
