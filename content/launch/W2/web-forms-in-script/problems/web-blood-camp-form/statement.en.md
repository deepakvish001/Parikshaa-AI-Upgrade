**Write `script.js`** so that sending `#camp-form` checks all four fields. The browser's own checks are off (`novalidate`).

| Field | Empty | Outside the limits |
|---|---|---|
| `#name` | `Write your name` | |
| `#age` | `Write your age` | `Age must be from 18 to 65` |
| `#weight` | `Write your weight` | `Weight must be 45 kg or more` |
| `#group` | `Choose your blood group` | |

18, 65 and 45 are allowed. A name of only spaces is empty.

**Each time the form is sent** (button or Enter):

- **Every** wrong field shows its message in its own line, `#name-error`, `#age-error`, `#weight-error` or `#group-error`, and gets `aria-invalid="true"`.
- For every right field that line is empty and `aria-invalid` is not there.
- Focus goes to the **first** wrong field, in page order.
- `#thanks` is empty if anything is wrong. If all is right, it says `Thank you, Meera Joshi. See you at the camp.`, with the typed name without outer spaces.

The page does not reload, and typed text stays.

**Example.** Age `17`, weight `44`, the rest right: two messages, focus in the age field.
