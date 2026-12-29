**In `index.html`, finish the four fields of the parcel slip so that the office gets the right lines.** The dark box beside the form shows live what would be sent. The labels, `style.css`, `script.js` and `parcel.svg` are ready.

| Label | `name` | What is sent |
|---|---|---|
| `Sender` | `sender` | the words typed |
| `Town` | `town` | the words typed |
| `What is inside` | `inside` | `books` for `Books`, `clothes` for `Clothes`, `glass` for `Glass things` |
| `Handle with care` | `care` | `yes` when ticked, nothing when not |

`Town` also suggests towns while people type:

- Put these five in a `<datalist>`, in this order: `Nashik`, `Indore`, `Guntur`, `Salem`, `Siliguri`. Join the list to the field.
- Any other town can still be typed, and the slip prints with it.

The box is not ticked when the page opens, and the words on the page stay as they are.

Example: `Asha`, `Nashik`, `Glass things`, box ticked. The office gets `sender = Asha`, `town = Nashik`, `inside = glass` and `care = yes`. Below, the page says `Towns it suggests: Nashik, Indore, Guntur, Salem, Siliguri`.
