In the parcel room of Kaveri hostel some tracking numbers are longer than a phone is wide. They must not push the button out of the card. **Write the CSS in `style.css`.** The HTML is fixed.

Each `.parcel` holds a `.parcel-icon`, a `.parcel-text` and a `.collect` button. In the text are a name `.who` and a tracking number or e-mail address `.track`.

- The three parts stand in one row, with `12px` between them, all centred up and down in the card. The padding of the card (`12px 16px`) is given.
- The icon box stays `40px` wide and high. The words of a button stay on one line.
- `.parcel-text` takes all the room that is left, so every button ends at the right padding, after a short number too.
- `.who` and `.track` each stay on one line. A text that does not fit is cut at the end with dots, made with `text-overflow: ellipsis`.
- A wider card shows more of a text: it is cut only when there is no more room.
- The page never scrolls sideways, at any width from 320 px up.

For example, at 320 px the first card shows the icon, a number like `NKC-7741-0…` and the whole button `Collect`. At 1280 px the same number runs on until 12 px before the button.
