**Make all controls look like one family in `style.css`.** The HTML is fixed: two forms, each control in a box `.field`.

These rules hold for **every `input`, `select` and `button`**, whatever its type:

- It is exactly `48px` high, padding and border counted in.
- It is as wide as its `.field`, and never wider.
- It uses the page's font: same family and the same size, `17px`.

The grey example text in an empty field:

- It has the colour `#61756a` and full opacity (`1`). The given `sun.js` reads it when the page opens and shows it under "Sun check".
- What a person types stays darker, in the page's `#14291f`.

The other colours, padding and border are given; keep them. The page never scrolls sideways, also on a phone.

**Example.** In "Take a cycle", the field "Hours" and the button "Book the cycle" stand side by side on the tablet. Both are 48 px high. "1 to 8" is grey; a typed `3` is dark.
