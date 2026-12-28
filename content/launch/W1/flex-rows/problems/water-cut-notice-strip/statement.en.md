Water stops at 2 pm in Block C, and nobody reads the notice. The strip at the top must hold its three parts in one row, and it must stay in sight while people scroll. **Write the CSS in `style.css`.** The HTML is fixed.

The strip is `.strip`. Inside it are `.strip-icon`, `.strip-text` and `.strip-button`, in this order.

**One row**

- Icon, text and button stand side by side, at every screen width from 320 px up.
- All three are centred up and down inside the strip.
- `.strip` has a padding of `12px` above and below and `16px` left and right. The gap between the parts is `12px`.
- The text takes all the space that is left, so the button ends at the right edge of the padding.
- On a narrow screen only the text wraps to more lines. The icon stays `24px` wide, and the words `Got it` stay on one line.

**Always in sight**

- Before any scrolling the strip is above the heading and covers nothing.
- When the page scrolls, the strip stays at the very top of the screen, over the notices.
