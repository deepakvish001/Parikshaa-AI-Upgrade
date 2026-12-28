Selvi prints the monthly bills of her ration shop on pink paper. Each bill has three columns, but the prices now run off the right side of the paper. **Correct the columns in `style.css`.** The HTML is fixed: each `.row` holds an `.item`, a `.qty` and an `.amount`.

- Between two columns there is `16px` of space. Do not remove it.
- The width left after these two gaps is divided into 10 equal shares: `.item` gets 5, `.qty` gets 3 and `.amount` gets 2.
- Together the columns fill the row exactly. Each price ends where the line under its row ends, never outside the paper.
- In every row of a bill the columns begin at the same place.
- A long word such as "Thuvaramparuppu" does not make its column wider. If there is too little room, it breaks and goes on in the next line of the same column.
- All this is true for both bills, at every width from 320 px up. The page never scrolls sideways.

**Example.** On a 375 px phone a row is 311 px wide. The gaps take 32 px, so one share is 27.9 px. The three columns are about 140, 84 and 56 px wide.
