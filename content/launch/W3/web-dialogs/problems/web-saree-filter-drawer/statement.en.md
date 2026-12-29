**Write `script.js`** so that `Filters` opens the drawer `#filters`. HTML, CSS and `list.js` are fixed.

`<dialog id="filters">` fills the whole screen. What looks like the drawer is `.sheet` inside it, at the right. The dark part beside it belongs to the dialog.

**Opening**

- `Filters` (`#open`) opens the dialog as a **modal**.
- The boxes show the filters the list uses **now**. At first none is ticked.

**`Show`** (`#show`)

- The list shows only sarees of ticked fabrics, and the drawer closes. `list.js` has `showSarees(["Cotton", "Linen"])` for the list and count. An empty array shows every saree.

**Closing without using**

- `Close` (`#close`), `Escape`, and a click on the dark part beside `.sheet` close the drawer. The list stays.
- Unused ticks are forgotten: the next opening shows the list's filters again.

**A click inside `.sheet`** never closes the drawer unless it is on `Show` or `Close`, also on the heading and empty space.

After every closing, focus is on `Filters` again.

**Example.** Tick `Silk`, press `Show`: 3 sarees. Open again, tick `Linen` too, click the dark part: still 3 sarees. Open again: only `Silk` is ticked.
