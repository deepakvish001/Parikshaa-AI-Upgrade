**In `index.html`, let a child choose any number of events, and add the parents' yes.** Now choosing `Kho-kho` removes `Long jump`.

**Events.** Each is a checkbox with `name="event"` and its own value:

| Label | Value |
|---|---|
| `100 m race` | `race-100` |
| `Long jump` | `long-jump` |
| `Kho-kho` | `kho-kho` |
| `Sack race` | `sack-race` |
| `Tug of war` | `tug-of-war` |

- The five are in one `<fieldset>`, and its `<legend>` says `Choose your events`.
- `Tug of war` is ticked when the page opens, and the child can untick it. Nothing else is ticked.

**Parents' yes.** The line `My parents have said yes` becomes the label of one more checkbox, with `name="consent"` and the value `yes`. It is not an event, so it stands after the `<fieldset>`, not in it.

A click on a label ticks its box. Keep the order. `style.css` and `flags.svg` are ready; the classes `track`, `lane` and `promise` give the look.

Example: a child ticks `Long jump` and `Sack race`. With `Tug of war`, all three are sent.
