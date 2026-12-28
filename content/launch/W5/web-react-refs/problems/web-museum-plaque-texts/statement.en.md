Each plaque in this museum holds its text to three lines. Now a long story is cut, and nobody can read the rest. **Change `plaque.jsx`** so that a cut text can be opened. The other files are fixed. Keep the ids and the classes; the class `held` keeps a text to three lines.

- **A button only where it is needed.** If the text does not fit in its three lines, the plaque has a button `Read all`. If all of it is in view, there is no button.
- **It follows the page.** When the page gets narrower or wider, or someone presses **Large text**, a plaque that no longer fits gets its button, and one that fits now loses it.
- **Read all** shows the whole text. The button then says `Show less` and closes the plaque again. `aria-expanded` is `true` on an open plaque and `false` on a closed one.
- **An open plaque stays open** and keeps `Show less`, whatever happens to the page. Once closed, it follows the first rule again.

Each plaque opens and closes on its own.

**Example.** On a page 1100 px wide, Boat lamp and Seed jar have `Read all`, and Spice scale has no button. At 360 px Spice scale has one too. Goat bell never needs one.
