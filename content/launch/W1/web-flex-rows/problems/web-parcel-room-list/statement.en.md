**In `style.css`, lay out the parcel rows so that long tracking numbers cannot push the button out.** The HTML is fixed. Each `.parcel` holds a `.parcel-icon`, a `.parcel-text` and a `.collect` button. In the text are a name `.who` and a tracking number or e-mail `.track`.

- The three parts stand in one row, `12px` apart, centred up and down in the card. The card's padding (`12px 16px`) is given.
- The icon box stays `40px` wide and high. A button's words stay on one line.
- `.parcel-text` takes all the room left, so every button ends at the right padding, after a short number too.
- `.who` and `.track` each stay on one line. Text that does not fit is cut at the end with dots, made with `text-overflow: ellipsis`.
- A wider card shows more: text is cut only when there is no more room.
- The page never scrolls sideways, from 320 px up.

For example, at 320 px the first card shows the icon, a number like `NKC-7741-0…` and the whole button `Collect`. At 1280 px the number runs on until 12 px before the button.
