**Write `script.js`** so that `#order-form` sends each order **once**.

The locked `post.js` gives `sendOrder(order, done)`:

- `order`: an object with `name`, `item` and `pin`, the form's field names.
- `done`: your function, called two seconds later as `done(error, receipt)`. Accepted: `error` is `null`, `receipt` a text like `P-101`. Sent back: `error` is a text saying why.

**On sending** (button or Enter; the browser checks the fields first), the page does not reload, and `#problem` and `#receipt` become empty.

**Until the answer** the button `#send` is disabled and says `Sending…`. No double click and no Enter sends a second order. Typed text stays.

**After the answer** the button works again and says `Send order`.

| | Accepted | Sent back |
|---|---|---|
| Line | `#receipt`: `Receipt P-101 for Meena` | `#problem`: the text of `error` |
| Form | as when the page opened | keeps everything |
| Focus | `Your name` | the button |

`Orders at the counter` counts every order that arrives. The locked button `2 seconds later` brings the answer at once.

**Example.** PIN code `194101` is sent back the first time. Press the button once more, and it goes through.
