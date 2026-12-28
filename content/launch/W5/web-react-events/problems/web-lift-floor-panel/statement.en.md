The new lift has a panel with one row for each floor: what is there, and a button. The buttons are drawn, but the lift does not move. **Make the buttons in `FloorPanel` work, in `floor-panel.jsx`.** The other files are fixed.

`FloorPanel` gets two props:

- `floors` is the list of floors. Each has a `sign` (`"0"`, `"2"`, `"B1"`) and a `place`.
- `onGo` is a function. Call `onGo(sign)` with a floor's sign and the lift goes there. The screen shows the floor and adds 1 to the trips.

What the page must do:

- **Before any click** the screen says `Where to?` and `Trips: 0`.
- A click on a button sends the lift to **the floor of its own row**. One click is one trip.
- A click on the name of the place does nothing. **Only the button** calls the lift.
- Keep the rows as they are: one `li` for each floor, in the order given, with a button such as `Floor 2`.

The button at the bottom is ready and takes you to another building, with other signs. It must work there too.

**Example.** Click `Floor 2` in the clinic building: the screen says `Floor 2: Eye doctor` and `Trips: 1`.
