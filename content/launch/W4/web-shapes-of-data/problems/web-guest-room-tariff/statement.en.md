Deodar Guest House shows its rooms on one page. The list of rooms in `rooms.ts` is ready, but the type `Room` knows only the name. **Finish `room.ts`: the type `Room` and the functions `details` and `total`.** The other files are fixed.

A type can describe an object: each field, a colon, and what it holds.

```ts
type Book = { title: string; pages: number };
```

A `Room` has exactly these four fields:

| Field | What it holds |
|---|---|
| `name` | a text (already there) |
| `beds` | a number |
| `attachedBath` | `true` or `false` |
| `rent` | rupees for one night, a number |

- `details(room)` gives the beds, then the bath: `2 beds, bath attached`. Without an attached bath it ends in `bath shared`. One bed is `1 bed`.
- `total(room, nights)` gives the rent for all the nights, as a number.

Write each field into the type and watch the errors go. `promise.ts` only checks that `Room` has the right shape. Do not use `any`, `as` or a `@ts-` comment in `room.ts`.

**Example.** Main house, 2 nights: Neem Room says `2 beds, bath attached` and `₹1800 for 2 nights`. Palash Room says `2 beds, bath shared` and `₹1300 for 2 nights`.
