A cricket club's kit room counts what it gives out, and the players who wait. Every count comes from the hook `useCount` in `use-count.js`, and that hook is right. But open a box or close the room, and the page goes blank. Tick **Kit from A to Z**, and the numbers stand at the wrong items.

**Repair the component `KitRoom` in `kit-room.jsx`.** The other files are fixed. Keep the texts, labels, ids and classes. More components may stand in it.

- **A number belongs to its item.** The row of the bats says `2 of 8 out`, wherever the row stands.
- **Open the next box** puts a new item on top, with nothing out. The other numbers stay.
- **Kit from A to Z** sorts the rows by name. Without the tick they stand as before.
- **Close the room** shows only `The kit room is closed` and the button **Open the room**.
- Overnight all the kit comes back. So after **Open the room** each item starts at `0`. The number of players stays, and opened boxes stay open.

**Example.** Give out two bats and one ball, then open the next box. The gloves are on top with `0 of 5 out`, the bats have `2 of 8 out`, the balls `1 of 12 out`.
