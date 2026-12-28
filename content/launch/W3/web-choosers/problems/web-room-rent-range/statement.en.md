A page lists the rooms near a college. Two sliders lie on one track: `#low` (Lowest rent) and `#high` (Highest rent). Both are plain `<input type="range">` fields, from ₹3,000 to ₹15,000 in steps of ₹500. **Write `script.js`.** The HTML, the CSS and `rooms.js` are fixed.

**The two ends**

- They always stay at least ₹1,000 apart. An end that is moved too far stops ₹1,000 before the other one. The other one never moves by itself.
- This holds for the pointer and for the keys of a slider: arrows, `Home`, `End`.

**What the page shows**, when it opens and at every movement, also while a slider is still held:

- `#range`: `₹5,000 to ₹9,000 a month`.
- `#year`: the same for 12 months, with Indian commas: `₹60,000 to ₹1,08,000 for a year`.
- `#rooms`: the rooms whose rent lies between the ends, both ends included, in the order of `rooms.js`. `roomCard(room)` gives you the `<li>`.
- `#count`: `6 rooms`, `1 room`, or `No room in this range`.
- The coloured bar: put `--from` and `--to` on `#track`, as the place of each end on the track: ₹3,000 is `0%`, ₹9,000 is `50%`, ₹15,000 is `100%`.
- `aria-valuetext` on each slider: its rent, like `₹5,000`.

**Example.** The page opens with ₹5,000 and ₹9,000. The lowest rent is pulled to ₹12,000: it stops at ₹8,000, and 2 rooms are left.
