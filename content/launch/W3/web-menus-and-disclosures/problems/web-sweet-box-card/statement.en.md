A sweet shop packs three boxes for a festival, and a card can go on each lid. The buttons do nothing yet. **Write `script.js`** so that each button opens and closes the card of its own box. The HTML and the CSS are fixed.

The boxes are `#nani`, `#masterji` and `#office`. Each has a button `.toggle`, a part `.card` and, inside that part, a text field `.text`. A closed part has the attribute `hidden`. When the page opens, all three are closed, and the HTML is already right for that.

**A click on the button of a closed card**

- The card opens: it is no longer `hidden`.
- The button has `aria-expanded="true"` and says `Close`.
- The focus goes into the text field, so one can type at once.

**A click on the button of an open card**

- The card is `hidden` again, and the button has `aria-expanded="false"`.
- The typed text is kept. It is there when the card opens again.
- The button tells if there is a text: `Change the card` if there is one, `Write a card` if the field is empty or holds only spaces.

Each box works alone, so two or all three cards may be open.

**Example.** Open Nani's card, type `Eat slowly, Nani`, and press `Close`: the button says `Change the card`. The office box says that from the start, because its card has a text already.
