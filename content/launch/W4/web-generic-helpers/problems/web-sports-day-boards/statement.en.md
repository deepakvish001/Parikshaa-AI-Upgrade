Two boards hang at the gate on sports day: who scored the most kabaddi points, and which stall sold for the most rupees. One function serves both. **Write `leaders` in `leaders.ts`.** The other files are fixed; read `main.ts` to see how it is called.

`leaders(items, score, places)` gives the items that lead, the highest score first:

- `score` gives the number for one item. An item with the score `0` is never on a board.
- Equal scores keep the order they have in `items`.
- `places` is how many to give. If others have **the same score as the last one**, they come too: nobody loses a place by a tie.
- With fewer items than places, give all that have a score.

**The types must agree.** `main.ts` hands over raiders and reads `raider.points` from what comes back, then does the same with stalls. So what comes out has the type that went in. Submit does not pass with a type error. Do not use `any` or `as` in `leaders.ts`.

`items` is `readonly`: leave it as it is. The line under the boards shows the raiders in their own order.

**Example.** With 2 places: `Lakshmi, 12 points`, `Gurpreet, 9 points`. With 3 places Suraj and Anita both have 7, so four raiders are listed. At the stalls three have sold for ₹1000, so 2 places show all four.
