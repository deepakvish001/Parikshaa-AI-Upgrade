An exam centre has two desks with one layout. The candidate's desk works: its `candidate`, `seat` and `onCall` go through `Layout`, `Header` and `Toolbar` down to `CornerMenu`. Press Superintendent and the same parts have nothing to show. **Change the four middle files `layout.jsx`, `header.jsx`, `toolbar.jsx`, `corner-menu.jsx`, and `candidate-desk.jsx` with them,** so that both desks work. The other files are fixed.

- **`Layout` gets** `title` for the `h2`, `badge` for the toolbar, `menu` for the inside of the corner menu, and its children for the body. `superintendent-desk.jsx` uses it this way already.
- **The candidate's desk looks as before:** Farida Khan's desk, `Seat B-14` with the class `badge`, and in the menu Paper of Farida Khan and Call the invigilator.
- **The superintendent gives no `badge`,** so there is nothing with that class.
- The word `candidate` stands in none of the four middle files.
- **The menu** is closed at first. Menu opens and closes it, with `aria-expanded` `true` or `false`. A press inside leaves it open, and the rough work stays as it was written.

**Example.** Press Menu and Call the invigilator: the line on top says `Seat B-14 is calling`. Go to the superintendent, press Menu and Answer the call: it says `Nobody is calling`.
