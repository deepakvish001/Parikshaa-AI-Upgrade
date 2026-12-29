**In `style.css`, draw the pass with a stub.** The HTML is fixed: `.ticket` holds `.ticket-main` and `.stub`.

**From 520 px up**

- `.stub` stands right of `.ticket-main`, both as high as the ticket.
- `.stub` is `160px` wide, border included. `.ticket-main` takes the rest.
- The tear line is the left border of `.stub`: `2px dashed #b79ccd`.

**Notches** are `.stub::before` and `.stub::after`. Each is a circle, `24px` wide and `24px` high, in the page's colour `#f4eefa`, placed absolutely from `.stub`, so that its centre is on the middle of the tear line and on the edge of the ticket:

- `::before` at the top end: `top: -12px`
- `::after` at the bottom end: `bottom: -12px`
- both: `left: -13px`

**Below 520 px**

- `.stub` stands under `.ticket-main`, both as wide as the ticket.
- The tear line is now the **top** border of `.stub`, same style. There is no left border.
- The notches move to the two ends of the new line: both `top: -13px`, `::before` `left: -12px`, `::after` `right: -12px`.
