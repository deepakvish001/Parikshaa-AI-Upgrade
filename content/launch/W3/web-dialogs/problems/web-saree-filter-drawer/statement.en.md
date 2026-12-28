On the page of Meena Saree House the `Filters` button does nothing. **Write `script.js`** so that it opens the drawer `#filters`. The HTML, the CSS and `list.js` are fixed.

The `<dialog id="filters">` fills the whole screen. What looks like the drawer is `.sheet` inside it, at the right. The dark part beside it belongs to the dialog.

**Opening**

- `Filters` (`#open`) opens the dialog as a **modal**: the page behind it cannot be used.
- The boxes show the filters that the list uses **now**. At first none is ticked.

**`Show`** (`#show`)

- The list shows only sarees of the ticked fabrics, and the drawer closes. `list.js` has a function for the list and its count: `showSarees(["Cotton", "Linen"])`. An empty array shows every saree.

**Closing without using**

- `Close` (`#close`), the `Escape` key, and a click on the dark part beside `.sheet` close the drawer. The list stays as it is.
- Ticks that were not used are forgotten: the next opening again shows the filters of the list.

**A click inside `.sheet`** never closes the drawer, unless it is on `Show` or `Close`. This holds for the heading and for the empty space too.

After every closing, the focus is on `Filters` again.

**Example.** Tick `Silk`, press `Show`: 3 sarees. Open again, tick `Linen` too, click the dark part: still 3 sarees. Open again: only `Silk` is ticked.
