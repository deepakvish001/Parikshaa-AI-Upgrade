> **From: Meera, bookings, Annapurna Caterers, Lucknow**
>
> The Mishra family rang at 11:15: 350 plates for the wedding on 21 November, and not 300. I typed 350, pressed **Save plates**, and the page said "Saved: 350 plates". After lunch I opened the page again: 300. I did it three times. The kitchen buys for 300 if I do not see it in time. Farhan says the same about cancelling: he cancelled the Khan engagement yesterday, and today it is "booked" again. An advance that I add stays, and I never see an error.

**Find out why and repair it.**

How it should work:

| Request | Answer |
|---|---|
| `GET /api/bookings` | `200` and all bookings, the nearest date first |
| `GET /api/bookings/2` | `200` and the booking `{"id": 2, "family": "Mishra", "event": "Wedding", "date": "2026-11-21", "hall": "Gomti Lawns", "plates": 300, "rate": 650, "advance": 50000, "status": "booked"}` |
| `PATCH /api/bookings/2` with `{"plates": 350}` | `200` and `{"id": 2, "plates": 350}` |
| `POST /api/bookings/2/advance` with `{"rupees": 10000}` | `200` and `{"id": 2, "advance": 60000}`, the new sum |
| `POST /api/bookings/1/cancel` | `200` and `{"id": 1, "status": "cancelled"}` |

- Once the answer is there, the change is saved: the next `GET` shows it, also after a restart of the server.
- Only the changed field changes. The rest of the booking stays.
- Plates are a whole number from 1 to 2000, else `400`.
- A number that no booking has: `404`, on all of these addresses.
- Every refusal is `{"error": "..."}`, and nothing is saved.

The server listens on `process.env.PORT` and uses `express`.
