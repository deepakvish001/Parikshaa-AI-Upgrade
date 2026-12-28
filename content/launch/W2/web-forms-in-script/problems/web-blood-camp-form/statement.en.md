A blood donation camp signs up donors on a page. The browser's own checks are off (`novalidate`), because the volunteers want clear words beside each field. **Write `script.js`** so that sending `#camp-form` checks all four fields.

| Field | Empty | Outside the limits |
|---|---|---|
| `#name` | `Write your name` | |
| `#age` | `Write your age` | `Age must be from 18 to 65` |
| `#weight` | `Write your weight` | `Weight must be 45 kg or more` |
| `#group` | `Choose your blood group` | |

18, 65 and 45 are allowed. A name of only spaces counts as empty.

**Each time the form is sent** (button or Enter):

- **Every** wrong field shows its message in its own line, `#name-error`, `#age-error`, `#weight-error` or `#group-error`, and gets `aria-invalid="true"`.
- For every right field that line is empty and the attribute `aria-invalid` is not there.
- The focus goes to the **first** wrong field, in the order of the page.
- `#thanks` is empty if anything is wrong. If all is right, it says `Thank you, Meera Joshi. See you at the camp.`, with the typed name without its outer spaces.

The page does not load again, and what was typed stays in the fields.

**Example.** Age `17`, weight `44`, the rest right: two messages, and the focus is in the age field.
