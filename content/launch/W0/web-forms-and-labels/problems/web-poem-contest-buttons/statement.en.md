**In `index.html`, make each of the three buttons do its own work.** Now `Count the lines` and `Start again` also send the unfinished poem. The look and the script are ready; you change only the buttons.

| Button | What it does |
|---|---|
| `Count the lines` | shows the number of lines, and sends nothing |
| `Send my poem` | sends the form |
| `Start again` | empties both fields, and sends nothing |

Rules:

- All three stay real `<button>`s inside the `<form>`, with the words above.
- `Count the lines` keeps its `id="count"`. The script listens to it and counts the lines that are not empty.
- Pressing Enter in `Title of the poem` also sends the poem.
- Write no script. Each button needs only the right attribute.

The line under the buttons tells what happened.

Example: type the title `First rain` and a one-line poem. `Count the lines` shows `Lines: 1`, and both fields keep their words. `Send my poem` then shows `Sent: First rain`.
