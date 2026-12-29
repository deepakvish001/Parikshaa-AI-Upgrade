**In `index.html`, give each field the `type` that fits it.** Now every field is `type="text"`, so a phone opens the same letter keyboard even for a date.

Use each of these once: `date`, `email`, `file`, `number`, `search`, `tel`, `text`.

| Label | What the field must do |
|---|---|
| `Full name` | takes any words; it is right already |
| `Age` | takes a number that you can count up and down |
| `Mobile number` | opens the dial keys; nobody counts with it, and a `0` in front stays |
| `Email` | opens a keyboard with `@`; the browser asks again if the `@` is missing |
| `Find your village` | is a box to look something up |
| `Day of your visit` | lets you pick a day from a calendar |
| `Old report` | lets you choose a photo or PDF that is on the phone |

Rules:

- Change only the `type`. The labels, each field's `id` and `name`, and the order stay.
- `style.css` and `camp.svg` are ready.

Example: on `Day of your visit` a small calendar opens, so nobody has to ask if `02/03` means March or February.
