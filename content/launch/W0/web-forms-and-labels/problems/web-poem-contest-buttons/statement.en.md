Asha is half way through her poem. She presses `Count the lines` to see how long it is, and the page sends the unfinished poem to the judges. `Start again` does the same. **In `index.html`, make each of the three buttons do its own work.** The look and the script are ready; you change only the buttons.

| Button | What it does |
|---|---|
| `Count the lines` | shows the number of lines, and sends nothing |
| `Send my poem` | sends the form |
| `Start again` | empties both fields, and sends nothing |

Rules:

- All three stay real `<button>`s inside the `<form>`, with the words above.
- `Count the lines` keeps its `id="count"`. The script listens to that button and counts the lines that are not empty.
- Pressing Enter in `Title of the poem` also sends the poem.
- Write no script. Each button needs only the right attribute.

The line under the buttons tells you what happened.

Example: type the title `First rain` and a poem of one line. `Count the lines` shows `Lines: 1`, and both fields keep their words. `Send my poem` then shows `Sent: First rain`.
