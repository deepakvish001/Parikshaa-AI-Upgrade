Harish Joshi of Deodar House, Binsar, pastes travel agents' lists of guests into this page on the office computer:

> Most lists go in well. But with some the wheel turns for ever. Last week a list had Alok Sah in "Rhododendron". We have no such room.
>
> On Friday a list had Neha Tamta on 31/10/2026, and **the whole site went away**, for my wife too, until my nephew switched it on again.

**How the app should work**

- `POST /api/lists` takes `{"agent", "rows"}`. A row is `{"guest", "room", "from", "nights"}`. Without an agent's name or a list of rows: `400`.
- Every other list, even an empty one, gets `200` and `{"added": 1, "refused": [{"row": 2, "why": "No such room"}]}`. Rows count from 1; refused ones stand in the list's order.
- `why` is `No guest name`, `The nights are not right` (a whole number from 1 to 30), `No such room` or `The date is not right` (`from` is a day of the calendar, written `2026-10-31`).
- Good rows go into the book, whatever the others are like. `GET /api/bookings` shows the book.

`Deodar`, `Burans` and `Attic` are kinds of room, enough of each. Fixed files: `rooms.js`, the data, the style sheet.

**Find the cause and repair it; every other answer must stay as it is.**
