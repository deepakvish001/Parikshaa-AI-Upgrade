**In `style.css`, make a tooltip for each berth of coach B4.** The HTML is fixed: every `.row` is a list of seats, and each `.seat` button has its details in `data-tip`.

**The box** is `.seat::after`

- It shows the text of `data-tip`, white on `#14213d`.
- It is `160px` wide, padding included, and ends `10px` above the seat. A seat is `48px` high, so its `bottom` is `58px`.
- It is centred on its seat. But in every row the **first** box has `left: 0` and the **last** `right: 0`, with no shift, so no box leaves a 320 px screen.

**The arrow** is `.seat::before`

- A triangle pointing down, cut with `clip-path`: `16px` wide, `8px` high, also `#14213d`.
- Its tip is `2px` above the seat (`bottom` is `50px`). It is centred on every seat, also the first and last.

**When they show**

- At rest both have `opacity: 0`. With mouse or keyboard focus on the seat, both have `1`.
- They fade in `0.15s`, but not for users who ask for less motion (`prefers-reduced-motion`).
- They take no clicks: a seat under an open tooltip still works.

For example: at 320 px, Tab to seat 6 shows "Upper berth, free". It ends at the seat's right edge, and the arrow points at the 6.
