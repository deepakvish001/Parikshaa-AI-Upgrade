**In `index.html`, finish the three fields of the bus pass form.** The labels, `style.css` and `bus.svg` are ready.

1. `Your name`: keep this one-line field and give it `name="student"`.
2. `Route`: a drop-down list (`<select>`) with `name="route"`. The first option is `Choose a route`, with an empty value. After it come two groups, each with its name above its routes:

| Group | Option | Value |
|---|---|---|
| `City routes` | `Railway Station` | `C4` |
| `City routes` | `Civil Lines` | `C9` |
| `Village routes` | `Rampur` | `V2` |
| `Village routes` | `Sonpur` | `V7` |
| `Village routes` | `Devgaon` | `V11` |

3. `Why do you need the pass?`: a field for longer text (`<textarea>`) with `name="reason"`, 4 rows high.

Rules:

- A group's name cannot be chosen, and `Choose a route` is in no group.
- When the page opens, the list shows `Choose a route`.
- Keep the order above. Each label still belongs to its field.

Example: choosing `Rampur` sends `route=V2`. If nothing is chosen, the route sent is empty.
