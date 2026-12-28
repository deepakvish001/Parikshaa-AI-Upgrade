Kamla fills in the ration form with the keyboard only. The Tab key runs down the left side, jumps up to the right, then drops to `Sugar (kg)`. It never stops at `What is a card number?`. **In `index.html`, put the form in the order in which people read it, so that Tab simply follows.** `style.css`, `script.js` and `awning.svg` are ready.

The right order, on the page and with Tab:

1. `Card number`
2. `What is a card number?`
3. `Name on the card`
4. `Village`
5. `Rice (kg)`
6. `Wheat (kg)`
7. `Sugar (kg)`
8. `Ask for my ration`

Rules:

- On a laptop the board fills row by row, from left to right, in the order of your HTML. On a phone it is one column.
- No element has a `tabindex` above 0.
- `What is a card number?` is a real `<button>` and keeps its `id="help"`. A click, Enter or Space shows the note, and once more hides it. It does not send the form.
- The labels, the note and `Ask for my ration` stay as they are.

Example: from `Card number`, one Tab goes to `What is a card number?`. Enter shows `It is the 10 digits under your photo.` The next Tab goes to `Name on the card`.
