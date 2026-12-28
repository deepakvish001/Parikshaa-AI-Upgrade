The bus stand at Wai gets a new board. In the office the names are typed in the ordinary way, `Satara` or `Kolhapur`, and other pages use them like that. The painter wants road-sign letters: capitals, set wide apart. **Give the letters of the board their look in `style.css`.** The HTML and `page.css` are fixed, so the typed names stay as they are.

| Part | Case | Space between letters |
|---|---|---|
| `.stand`, the name of the bus stand | all capitals | `6px` |
| `.place`, where the bus goes | all capitals | `3px` |
| `.via`, the small line under it | as typed | `normal` |

- All three use this list of fonts, in this order: Highway Gothic, Arial Narrow, Arial, and last any font without serifs, `sans-serif`. The browser takes the first one the computer has.
- Put a font name that has a space in it in quotes. `sans-serif` stands without quotes.
- `.via` stands inside `.place` in the HTML.
- The times and the line about passes, `.time` and `.desk`, stay as they are.

Example: the first row reads SATARA in wide capitals. Under it stands "Pachwad se hokar" in ordinary letters with ordinary space, and at the right 06:15 as before.
