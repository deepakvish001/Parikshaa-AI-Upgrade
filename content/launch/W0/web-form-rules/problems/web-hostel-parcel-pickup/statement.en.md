Students of Nilgiri Hostel collect parcels at the gate and fill in a small form on their phones. The delivery company sends each of them a 6-figure pickup code by SMS. Typing is slow, and codes arrive wrong at the desk.

**Change the four fields in `index.html`** so that the phone helps. Their labels, `id` and `name` stay as they are.

1. **Your name**: the browser may offer the student's saved name: `autocomplete="name"`.
2. **Mobile number**: `type="tel"` opens the phone keypad, and `autocomplete="tel"` offers the saved number.
3. **Pickup code**:
   - It is exactly `6` characters: `minlength` refuses a shorter code, `maxlength` stops the typing after the sixth.
   - `inputmode="numeric"` opens a keypad with digits.
   - `autocomplete="one-time-code"` lets the phone offer the code from the SMS.
   - A code may begin with `0`. The desk must get it exactly as typed, also when the student presses the up arrow key in the field.
4. **Note for the desk**: at most `80` characters. It may stay empty.

The first three fields are `required` already. `desk.js` is ready: it shows on the desk screen what the form sends.

**Example.** `Irfan Shaikh`, `9845012345` and the code `004812`: the desk screen shows `004812` and `Irfan Shaikh, 9845012345`.
