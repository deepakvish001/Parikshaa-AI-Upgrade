At the foot of Chandni Hill, a page asks the upper station how many ropeway seats are left. The code does not wait for the answer, so the board says `[object Promise] seats left`.

`seatsLeft(tripId)` in `server.ts` gives a `Promise<number | null>`: not the number, but a promise that a number or `null` will come. An `async` function can `await` it, and gives a promise itself.

**Mend both functions in `enquiry.ts`, their types too.** The other files are fixed.

`seatLine(tripId)` promises the text for one trip:

- `null`, the trip is not running: `Not running`
- `0`: `Full`
- `1`: `1 seat left`
- more, such as 12: `12 seats left`

`seatsInAll(tripIds)` promises the sum of the seats. A trip that is not running adds 0, and an empty list gives 0. **Ask about all the trips together**, not one after the other; the page shows how many questions were open at one time.

`rules.ts` holds lines that the types must refuse, each under `@ts-expect-error`. If your types let one through, that line is itself an error, and Submit does not pass. Do not use `any` or `as` in `enquiry.ts`.

**Example.** Saturday shows `12 seats left`, `1 seat left`, `Not running`, `24 seats left`. **Count all seats** then shows `37 seats in all, 4 trips asked at one time`.
