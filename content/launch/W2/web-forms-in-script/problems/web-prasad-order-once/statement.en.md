Last Diwali an impatient double click brought a family two laddu boxes. **Write `script.js`** so that `#order-form` sends each order **once**.

The locked `post.js` gives you `sendOrder(order, done)`:

- `order`: an object with `name`, `item` and `pin`, the names of the form's fields.
- `done`: a function of yours, which it calls two seconds later as `done(error, receipt)`. Accepted: `error` is `null` and `receipt` a text like `P-101`. Sent back: `error` is a text that says why.

**On sending** (button or Enter; the browser checks the fields first), the page does not load again, and `#problem` and `#receipt` become empty.

**Until the answer** the button `#send` is disabled and says `Sending…`. No double click and no Enter sends a second order. What was typed stays.

**After the answer** the button works again and says `Send order`.

| | Accepted | Sent back |
|---|---|---|
| Line | `#receipt`: `Receipt P-101 for Meena` | `#problem`: the text of `error` |
| Form | as it was when the page opened | keeps everything |
| Focus | `Your name` | the button |

`Orders at the counter` counts every order that arrives. The locked button `2 seconds later` brings the answer at once.

**Example.** PIN code `194101` is sent back the first time. Press the button once more, and it goes through.
