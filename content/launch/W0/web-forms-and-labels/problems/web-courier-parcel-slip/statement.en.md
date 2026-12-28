People fill in this parcel slip, but the office gets almost nothing. The dark box beside the form shows live what would be sent. **In `index.html`, finish the four fields so that the office gets the right lines.** The labels, `style.css`, `script.js` and `parcel.svg` are ready.

| Label | `name` | What is sent |
|---|---|---|
| `Sender` | `sender` | the words typed |
| `Town` | `town` | the words typed |
| `What is inside` | `inside` | `books` for `Books`, `clothes` for `Clothes`, `glass` for `Glass things` |
| `Handle with care` | `care` | `yes` when it is ticked, nothing when it is not |

The `Town` field also suggests towns while people type:

- Put these five in a `<datalist>`, in this order: `Nashik`, `Indore`, `Guntur`, `Salem`, `Siliguri`. Join the list to the field.
- They are only a help. Any other town can be typed, and the slip prints with it.

The box is not ticked when the page opens, and the words on the page stay as they are.

Example: `Asha`, `Nashik`, `Glass things`, and the box ticked. The office gets `sender = Asha`, `town = Nashik`, `inside = glass` and `care = yes`. Below that the page says `Towns it suggests: Nashik, Indore, Guntur, Salem, Siliguri`.
