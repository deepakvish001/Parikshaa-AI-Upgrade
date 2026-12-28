Bhaskar brings drinking water in big jars. Every morning something in his round changes. **Make the component `JarRound` in `jar-round.jsx` work.** The other files are fixed. Keep the id `load`, the classes of a row and the names of the buttons.

- **Add house** puts a new house at the end of the list, with 1 jar. The ready component `AddHouse` calls `onAdd` with the text as it was typed. Take away the spaces around the name. If nothing is left, no house is added.
- **One more jar** gives that house one more; it stays in its place.
- **Skip** takes that house out.
- **New round** brings back the list `morning` from `houses.js`, with its own numbers of jars.

Two houses may have the same name. A button changes its own row only.

A row has the class `house`, with the name in `.house-name` and `1 jar` or `2 jars` in `.house-jars`. For a screen reader the buttons are called `One more jar for Khan` and `Skip Khan`.

`#load` counts what is in the list: `3 houses, 6 jars`, or `1 house, 1 jar`. An empty list says `No houses left`.

**Example.** Add `Rao`: Rao is the last row, and the line says `4 houses, 7 jars`. Click One more jar for Rao: `4 houses, 8 jars`.
