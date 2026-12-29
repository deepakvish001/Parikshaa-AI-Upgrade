**Change `directory.jsx`** so that the kind buttons, **Food** to **Help**, lead to a stall in a long scrolling list of 19 fair stalls. They do nothing yet. The other files are fixed. Keep the names, the texts, the class `box` and the `StallRow` for each stall.

- **A press on a kind** goes to the first stall of that kind **in the list as it stands now**: turned around by **Start at the other gate**, or shortened by **Only open now**.
- **That row** stands at the top edge of the box, at once, without a slow slide. Near the end of the list the box cannot go that far: then it is scrolled to its end, and the whole row is inside.
- **The row has the focus.** `StallRow` is ready for that: it gives its `li` to `ref`.
- **Every press works**, also the same button again after you have looked elsewhere in the box.
- **Only the box scrolls.** On a screen that shows the whole box, the page stays where it is.
- A button is disabled while no stall of its kind is in the list.

**Example.** **Toys** goes to Wooden tops. Tick **Only open now**: Wooden tops is closed, so **Toys** goes to Paper snakes. **Clay** is disabled, because every clay stall is closed.
