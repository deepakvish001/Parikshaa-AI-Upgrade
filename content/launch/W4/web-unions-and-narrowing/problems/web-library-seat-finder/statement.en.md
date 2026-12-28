At the Town Library a reader types a card number and sees which seat is booked for the day. **Write the function `seatText` in `finder.ts`**. It gets the text from the field and gives the answer for the page. The other files are fixed; the bookings are in `bookings.ts`.

| Typed | The answer |
|---|---|
| `4021`, a card with a seat | `Nida Khan: floor 2, seat 14` |
| `9999`, a card without one | `No seat booked on card 9999` |
| nothing, or only spaces | `Type a card number` |

- Spaces before and after the number do not count, and no answer shows them.
- Floor `0` is the ground floor and seat `0` is the one beside the door. Both are real: `Sunita Oraon: floor 1, seat 0`.

**The types must agree.** In the file you get, a search that finds nothing stops the page with an error, and TypeScript warns of it. Submit does not pass while there is a type error. Do not hide it: in `finder.ts` write no `any`, no `as`, no `@ts-` comment, and no `!` after a value.

**Example.** Type `4033` and press **Find my seat**: `Rohan Iyer: floor 1, seat 7`. Then try `9999`: `No seat booked on card 9999`.
