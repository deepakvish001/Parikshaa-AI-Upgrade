**In `style.css`, hold the strip's three parts in one row and keep it in sight while people scroll.** It is a notice that water stops at 2 pm. The HTML is fixed. `.strip` holds `.strip-icon`, `.strip-text` and `.strip-button`, in this order.

**One row**

- They stand side by side, from 320 px up.
- All three are centred up and down inside the strip.
- `.strip` has a padding of `12px` above and below and `16px` left and right. The gap between the parts is `12px`.
- The text takes all the space left, so the button ends at the right edge of the padding.
- On a narrow screen only the text wraps. The icon stays `24px` wide, and the words `Got it` stay on one line.

**Always in sight**

- Before scrolling, the strip is above the heading and covers nothing.
- When the page scrolls, it stays at the very top of the screen, over the notices.
