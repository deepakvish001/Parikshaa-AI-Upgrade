Annapurna Gas Agency's old form shouted "wrong number" at the first digit. **Write `script.js`** so that each message comes at a polite moment.

The form `#gas-form` has the fields `#mobile` and `#pin`, and below them `#mobile-error` and `#pin-error`. `problemWith(field)` in `data.js` gives the message, or `""` for a right field.

**When a field shows its message**

1. **Typing, no message there:** nothing appears, however wrong.
2. **Leaving a field:** if it has text and is wrong, its message appears. A field left empty gets no new message.
3. **Typing while the message is there:** it follows each key. `10 digits needed, you have 5` becomes `… you have 6`, and with the key that makes it right it goes.
4. **After it has gone,** rule 1 holds again: a new message waits until the field is left or the form is sent.

A field has `aria-invalid="true"` while its message is there, otherwise no such attribute.

**Sending** (button or Enter) shows the messages of **all** wrong fields, also untouched ones, puts the focus in the first of them and empties `#booked`. If both are right, `#booked` says `Cylinder booked`; the page does not load again, and the fields keep their text.

**Example.** Someone types `98765` and goes to the PIN code: `10 digits needed, you have 5`. They come back and type the rest, and at the last digit it goes.
