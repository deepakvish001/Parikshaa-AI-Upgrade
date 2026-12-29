**Write `script.js`** so that the four switches of Room 214 work and the line below them is always right. They are `Fan`, `Tube light`, `Laptop` and `Night lamp`.

Each switch is a button `.switch`. `aria-pressed` says if it is on: `"true"` is on, `"false"` off. `style.css` draws the room from this attribute. `data-watts` holds its watts.

**A click on a switch**

- An off switch goes on, an on one goes off. The others stay.
- The button's name stays the same.

**The line `#power`**

- It adds the watts of everything that is on: `75 W in use`.
- When everything is off, `0 W in use`.

When the page opens, the night lamp is **already on**, and `#power` says `5 W in use`.

**Example.** The fan needs 70 watts and the night lamp 5. Click `Fan`: `75 W in use`. Click it again: `5 W in use`.
