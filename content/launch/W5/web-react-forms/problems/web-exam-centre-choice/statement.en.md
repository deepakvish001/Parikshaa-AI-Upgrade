Students choose where they will sit an exam. The three lists hang together, but the page does not know that yet. **Make the component `CentreForm` in `centre-form.jsx` work.** The centres are in `centres.js`. The other files are fixed. Keep the labels, the ids and the first option of each list.

- **City** offers the three cities. **Centre** offers the centres of that city, **Shift** the shifts of that centre, all in the order of `centres.js`.
- Centre is disabled until a city is chosen. Shift is disabled until a centre is chosen.
- **Another city** empties Centre and Shift.
- **Another centre** keeps the shift if the new centre has it too. If not, Shift is empty.
- What was emptied stays empty until the student chooses again. An empty list shows its first option.
- Lucknow and Kanpur each have a `Model Inter College`. They are two centres with different shifts.

The line `#choice` asks for the first thing that is missing: `Choose a city`, `Choose a centre` or `Choose a shift`. When all three are there it says `Lucknow, Model Inter College, Evening shift`.

**Example.** Choose Lucknow, Model Inter College, Evening. Now choose Gomti Girls School. It has no Evening, so Shift is empty and the line says `Choose a shift`.
