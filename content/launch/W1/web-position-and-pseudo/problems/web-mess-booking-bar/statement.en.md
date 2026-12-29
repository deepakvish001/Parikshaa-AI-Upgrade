**In `style.css`, keep the total bar in sight, and keep the page clear of it.** The HTML and script are fixed. The bar is `.bar`, the last line of the page is `.foot`, and every day has a "Book" button.

- The bar always lies at the bottom edge of the screen, however far the page is scrolled, also on a tall screen where the whole list fits.
- It reaches from the left edge of the screen to the right.
- Its height is given in `--bar-height`: `72px`, and `120px` on screens less than `480px` wide. Keep it.
- When the page is scrolled to its end, all of `.foot` can be read above the bar.
- When somebody walks down the list with Tab, no part of the focused button is under the bar.
- All this holds from 320 px up, and the page never scrolls sideways.

For example, on a screen 360 px wide and 600 px high the bar covers the last 120 px. If Tab reaches "Book Friday" there, the page scrolls until the whole button is above the bar.
