Asha Aunty cooks eight tiffins today, and hungry students want theirs fast. **Write `script.js`** so that the list shows only what matches the search and the `Only veg` box. The tiffins are in `TIFFINS`, in `data.js`; you cannot change that file.

**The list.** `#list` has one `<li>` for each tiffin that matches, in the order of `TIFFINS`. Its text is the name, a space and the price: `Rajma chawal ₹90`. All eight are there when the page opens.

**What matches**

- The name contains the search text anywhere. Capital and small letters are the same: `DOSA` finds `Masala dosa`.
- Spaces before and after the search text do not count. An empty search matches every tiffin.
- When `Only veg` is ticked, a tiffin must also have `veg: true`. Both rules hold together, whichever one was changed last.

**The line above.** `#count` says how many are shown: `8 tiffins`, or `1 tiffin` when there is one. When there is none, the list is empty and `#count` says `No tiffin found for "pizza"`, with the search text as it was typed, without the outer spaces. Whatever was typed is shown as plain text, also when it looks like HTML, such as `<b>hi</b>`.

The page changes with every key, and at once when the box is ticked or unticked.
