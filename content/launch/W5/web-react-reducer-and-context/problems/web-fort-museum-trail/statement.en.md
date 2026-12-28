The plan of a fort museum is made of rooms inside rooms. `plan.tsx` puts them together, but each room knows only its own name. **Write `room.tsx`** so that a room knows where it stands. The other files are fixed.

Each room keeps the class `room` and draws these, in this order:

- **Its heading.** The outermost room has an `h2`, a room in it an `h3`, and so on. Deeper than `h6` it stays `h6`.
- **Its trail**, class `trail`: all the rooms from the outermost to this one, joined with ` › `.
- **Its time**, class `closes`: `Closes 4:30 pm`. A room without its own `closes` has the time of the nearest room around it that has one. When there is none, it says `Ask at the gate`.
- **What stands in it** (`children`).

Other parts of the page can stand between two rooms, and a room can come later, at a click. Rooms side by side do not affect each other.

Submit does not pass with a type error.

**Example.** Coin hall stands in East wing, and that in Fort museum. It has an `h4`, the trail `Fort museum › East wing › Coin hall` and `Closes 4:30 pm`. Copper coins, inside it, also closes at 4:30 pm. Map gallery, beside it, says `Closes 6:00 pm`.
