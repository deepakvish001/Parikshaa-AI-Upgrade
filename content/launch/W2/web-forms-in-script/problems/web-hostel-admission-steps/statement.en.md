Kaveri Hostel's admission form has three steps. **Write `script.js`** for `#admission`.

**A step.** Only its `<section>` is seen, and only its `<li>` in `#steps` has `aria-current="step"`. Step 1 has no `Back`; step 3 has `Send form` instead of `Next`. After every move, the new step's `<h2>` has the focus.

**`Next`**, or Enter in a text field, checks this step only:

| Field | Right when | Message |
|---|---|---|
| `#name` | not empty | `Write your name` |
| `#age` | whole, 15 to 60 | `Age must be a whole number from 15 to 60` |
| `#guardian` | 10 digits | `Write 10 digits` |
| `#room` | chosen | `Choose a room` |
| `#town` | not empty | `Write your town or village` |

Spaces alone are empty. A wrong field gets its message in `#name-error`, `#age-error`, … and `aria-invalid="true"`; a right one has neither. The first wrong field gets the focus. If all are right, the next step comes. The browser's own checks must stay out.

**`#guardian-row`** is seen and checked only while the age is 15, 16 or 17.

**`Back`** and **`Change`** (opens its own step) check nothing. Typed text stays.

**Step 3** shows the present values, one `<li>` each. `#sum-you`: `Name: Asha`, `Age: 17`, `Guardian's phone: 9876543210` (only if asked for). `#sum-room`: `Room: Single`, `From: Kannur`.

**`Send form`** hides the form; `#sent` is seen, says `Form sent for Asha` and gets the focus. Nothing else sends.

**Example.** Asha changes her age from `17` to `19`: her guardian's phone leaves the summary.
