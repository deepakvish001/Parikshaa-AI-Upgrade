The Tarang fest prints a pass with a stub that the guard tears off. The web pass must look the same: two parts, a dashed line, and a round notch at each end of the line. **Write the CSS in `style.css`.** The HTML is fixed: `.ticket` holds `.ticket-main` and `.stub`.

**From 520 px up**

- `.stub` stands to the right of `.ticket-main`. Both are as high as the ticket.
- `.stub` is `160px` wide, its border included. `.ticket-main` takes the rest.
- The tear line is the left border of `.stub`: `2px dashed #b79ccd`.

**The notches** are `.stub::before` and `.stub::after`. Each is a circle, `24px` wide and `24px` high, in the page's colour `#f4eefa`. Each is placed absolutely, measured from `.stub`, so that its centre is on the middle of the tear line and on the edge of the ticket:

- `::before` at the top end: `top: -12px`
- `::after` at the bottom end: `bottom: -12px`
- both: `left: -13px`

**Below 520 px**

- `.stub` stands under `.ticket-main`, and both are as wide as the ticket.
- The tear line is now the **top** border of `.stub`, with the same style. There is no left border any more.
- The notches move to the two ends of the new line: both have `top: -13px`, `::before` has `left: -12px`, and `::after` has `right: -12px`.
