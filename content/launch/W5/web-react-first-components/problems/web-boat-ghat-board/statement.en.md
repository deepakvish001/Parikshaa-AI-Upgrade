At Assi ghat a board tells people about the boat that is at the steps now. Its texts were typed in by hand yesterday, and today some of them are wrong. **In `ghat-board.jsx`, make the component `GhatBoard` take its texts from `boat`.** The other files are fixed. Keep the tags and the classes.

`boats.js` gives you the object `boat`, and the starter imports it already. It has a `name`, a `time`, the `seats` that are left, and the `fare` for one person in rupees.

In JSX, braces hold a piece of JavaScript, and its value stands on the page: `<p>Fare: ₹{boat.fare}</p>` shows Fare: ₹40. You can also work something out inside the braces.

The board shows:

- in the `<h2>`: the name of the boat
- in `.time`: the time
- in `.seats`: `Seats left: 12`, also when it is `Seats left: 0`
- in `.family`: `Family of four: ₹160`, the fare for four people

The button **Next boat** brings another boat to the ghat and draws the board again. After the third boat the first one comes back. The button is given, you need not read `main.jsx`.

**Example.** The first boat is `Ganga Lehar`, `6:15 am`, `Seats left: 12`, `Family of four: ₹160`. After Next boat comes `Moti Rani` with its own time, seats and price.
