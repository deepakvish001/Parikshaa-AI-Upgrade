Hostel students book the laundry room here. Choose `Saturday`, then `Big drum`: the day is gone again. And a click on the second `Any` marks the first one. **In `index.html`, turn the two blocks into two separate questions, so that each keeps its own answer.** `style.css` and `washer.svg` are ready.

| Question | Choice | `value` |
|---|---|---|
| `Day` | `Any` | `any` |
| `Day` | `Saturday` | `sat` |
| `Day` | `Sunday` | `sun` |
| `Machine` | `Any` | `any` |
| `Machine` | `Small drum` | `small` |
| `Machine` | `Big drum` | `big` |

Rules:

- Each question is its own `<fieldset>`, and its `<legend>` says `Day` or `Machine`.
- The radio buttons of the first have `name="day"`, those of the second `name="machine"`. Each has the `value` in the table, and the order stays.
- Every choice keeps its label. A click on a label marks its own radio button, also for the two that both say `Any`.
- No `id` is on the page twice.
- Nothing is chosen when the page opens.

Example: click `Saturday`, then `Big drum`. Both stay chosen, and the form sends `day=sat` and `machine=big`. Now click `Sunday`: only the day changes.
