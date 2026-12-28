Two days before the wedding the family still moves guests around. On the page nobody can be moved yet. **Make the component `Seating` in `seating.jsx` work.** The other files are fixed. Keep the texts and the ids: `line`, and `guests-lotus`, `seats-lotus` and so on.

- **A guest's name** chooses that guest: `aria-pressed="true"`, for one guest at most. A second click lets the guest go.
- **Move here** brings the chosen guest to this table, behind those who sit there. It is disabled when nobody is chosen, when the guest sits here already, and when all seats are taken. **No table yet** has no limit.
- **Close table** removes the table. Its guests go to the end of **No table yet**, in the order they sat.
- After Move here or Close table nobody is chosen.
- **First plan** brings back all tables and guests as in `plan.js`. Nobody is chosen.
- Each table says how full it is: `3 of 4 seats`. The line on top says `9 guests, 2 without a table`.

A guest is always in exactly one place.

**Example.** Choose Bittu. Marigold is full, so its Move here is disabled. Click Move here at Jasmine: Colonel Rao and Bittu sit there, `2 of 4 seats`, and the line says `9 guests, 1 without a table`.
