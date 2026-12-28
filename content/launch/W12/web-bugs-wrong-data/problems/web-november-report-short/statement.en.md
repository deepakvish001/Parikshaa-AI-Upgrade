> **From: Mr. Kulkarni, accountant, Shivaji Ground**
>
> I asked for the report from 1 to 30 November 2026. It says 38,600 rupees. By my cash book it is 45,100. The match of Gangapur Road XI on 30 November, 7:00 in the evening, 6,500 rupees, is not in it at all.
>
> One more thing. The Night Riders played under the floodlights on 9 November, 2:00 at night. The report has no 9 November. Their 6,000 rupees stand under 8 November, together with Panchavati's. The booking register on the same page shows both matches with the right day and hour, so the bookings are fine. Days in the middle of the month are right too.

**Find out why and repair it.** There may be more than one cause.

How it should work:

| | |
|---|---|
| `GET /api/report?from=2026-11-01&to=2026-11-30` | `200` and `[{"day": "2026-11-03", "bookings": 1, "rupees": 4500}, …]` |
| `GET /api/bookings` | `200` and the register, as it is today |

- A booking belongs to the day on which it starts in Nashik (`+05:30`).
- `from` and `to` are days in Nashik too. Both count in full, from midnight to midnight. They may be the same day.
- One line for each day with a booking, oldest first. Days without a booking have no line.
- A day that is missing or not written as `2026-11-01`, or a `from` after `to`: `400` and `{"error": "..."}`.
- The bookings in `data/bookings.json` stay as they are: another program writes that file.

The server listens on `process.env.PORT` and uses `express`.
