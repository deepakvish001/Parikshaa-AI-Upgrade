**Write `script.js`** so that each button opens and closes the card of its own box. HTML and CSS are fixed.

The boxes are `#nani`, `#masterji` and `#office`. Each has a button `.toggle`, a part `.card` and inside it a text field `.text`. A closed part has `hidden`. All three start closed, and the HTML is right for that.

**Click on a closed card's button**

- The card opens: no longer `hidden`.
- The button has `aria-expanded="true"` and says `Close`.
- Focus goes into the text field.

**Click on an open card's button**

- The card is `hidden` again, and the button has `aria-expanded="false"`.
- The typed text is kept. It is there when the card reopens.
- The button tells if there is a text: `Change the card` if so, `Write a card` if the field is empty or only spaces.

Each box works alone, so two or all three may be open.

**Example.** Open Nani's card, type `Eat slowly, Nani`, press `Close`: the button says `Change the card`. The office box says that from the start, because its card has a text already.
