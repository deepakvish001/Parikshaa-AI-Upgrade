In Phool Ghar's order form you choose where the garlands go. If the place is not in the list, `New address` should open a small panel with a form of its own. **Write `place-field.tsx` and `address-panel.tsx`.** The other files are fixed. Keep the id `place`, the labels and the button texts.

- **Its place.** HTML allows no form inside a form. So the panel stands in `<div id="layer">` of `index.html`, although `PlaceField` is inside the order form.
- **Opening.** The panel has the role `dialog` and the name `New address`, by `aria-labelledby` or `aria-label`. The field `Address` is empty and has the focus.
- **`Add address`**, or `Enter` in the field, puts the address at the end of `Deliver to` and chooses it. The panel closes, and the focus is on `Deliver to`. An address that is there already is only chosen.
- An empty address, or only spaces, adds nothing, and the panel stays open.
- **`Close`**, or `Escape` in the panel, closes it and adds nothing. The focus is on `New address`.
- **The order waits.** Only `Send order` sends it: until then `#sent` says `No order sent yet`. What is typed in the order form stays.

Submit does not pass with a type error.

**Example.** Add `Gate 3, Lake Road`. It is chosen, and `#sent` still says `No order sent yet`. With 5 garlands, `Send order` gives `Order 1: 5 x Marigold to Gate 3, Lake Road`.
