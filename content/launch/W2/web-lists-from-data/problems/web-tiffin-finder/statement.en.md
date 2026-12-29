**Write `script.js`** so that the list shows only what matches the search and the `Only veg` box. `TIFFINS` is in `data.js` (you cannot change it).

**List.** `#list` has one `<li>` per matching tiffin, in the order of `TIFFINS`: name, a space and price, `Rajma chawal ₹90`. All eight are there when the page opens.

**What matches**

- The name contains the search text anywhere. Case does not matter: `DOSA` finds `Masala dosa`.
- Spaces before and after the search text do not count. An empty search matches all.
- When `Only veg` is ticked, a tiffin must also have `veg: true`. Both rules hold together, whichever changed last.

**Line above.** `#count` says how many are shown: `8 tiffins`, or `1 tiffin`. When none, the list is empty and `#count` says `No tiffin found for "pizza"`, with the text as typed, without outer spaces. Typed text is shown as plain text, also `<b>hi</b>`.

The page changes with every key, and at once when the box is ticked or unticked.
