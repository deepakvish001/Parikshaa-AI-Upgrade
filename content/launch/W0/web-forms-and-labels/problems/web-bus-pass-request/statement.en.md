Students ask for a bus pass here. In the `Route` field each one types something else: "station", "Rly Stn", "bus 4". The office needs the route's code. **In `index.html`, finish the form's three fields.** The labels, `style.css` and `bus.svg` are ready.

1. `Your name`: keep this one-line field and give it `name="student"`.
2. `Route`: a drop-down list (`<select>`) with `name="route"`. The first option is `Choose a route`, and its value is empty. After it come two groups, each with its name above its routes:

| Group | Option | Value |
|---|---|---|
| `City routes` | `Railway Station` | `C4` |
| `City routes` | `Civil Lines` | `C9` |
| `Village routes` | `Rampur` | `V2` |
| `Village routes` | `Sonpur` | `V7` |
| `Village routes` | `Devgaon` | `V11` |

3. `Why do you need the pass?`: a field for a longer text (`<textarea>`) with `name="reason"`, 4 rows high.

Rules:

- A group's name cannot be chosen, and `Choose a route` is in no group.
- When the page opens, the list shows `Choose a route`.
- Keep the order above. Each label still belongs to its field.

Example: Meena chooses `Rampur`. She reads the word `Rampur`, but the form sends `route=V2`. If she chooses nothing, the route it sends is empty.
