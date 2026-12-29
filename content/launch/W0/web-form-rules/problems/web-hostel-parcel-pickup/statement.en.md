**Change the four fields in `index.html`** so that a phone helps to fill them. Their labels, `id` and `name` stay.

1. **Your name**: `autocomplete="name"` lets the browser offer the saved name.
2. **Mobile number**: `type="tel"` opens the phone keypad, and `autocomplete="tel"` offers the saved number.
3. **Pickup code** (sent by SMS):
   - It is exactly `6` characters: `minlength` refuses a shorter code, `maxlength` stops the typing after the sixth.
   - `inputmode="numeric"` opens a digit keypad.
   - `autocomplete="one-time-code"` lets the phone offer the code from the SMS.
   - A code may begin with `0`. The desk must get it exactly as typed, also when the student presses the up arrow key in the field.
4. **Note for the desk**: at most `80` characters. It may stay empty.

The first three fields are `required` already. `desk.js` is ready and shows what the form sends.

**Example.** `Irfan Shaikh`, `9845012345` and the code `004812`: the desk screen shows `004812` and `Irfan Shaikh, 9845012345`.
