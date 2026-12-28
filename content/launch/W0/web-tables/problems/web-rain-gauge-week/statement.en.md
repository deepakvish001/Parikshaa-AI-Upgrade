Class 6 of a village school measures the rain every morning. The week is written as loose lines, and the eye has to hunt for a number. **In `index.html`, turn the six lines under "This week" into one `<table>`.** The styles are ready.

Rules:

- The page has one `<table>` with six rows, `<tr>`. They stand in the order of the lines.
- The first row has three header cells, `<th>`: `Day`, `Rain (mm)` and `Sky`.
- Each of the other five rows is one day, from `Monday` to `Friday`. It has three plain cells, `<td>`: the day, the rain, the sky.
- Each cell holds only its own word or number. The dashes between them go away.
- On a dry day the rain cell says `0`. It is not left empty: an empty cell could also mean that nobody looked.
- When the table is there, delete the six old `<p>` lines. The heading and the rest of the page stay.

Example: the line `Monday - 12 - Cloudy` becomes one row with three cells: `Monday`, then `12`, then `Cloudy`. On the page, `12` now stands right under `Rain (mm)`.
