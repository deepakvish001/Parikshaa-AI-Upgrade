Room 214 of the hostel has four switches: `Fan`, `Tube light`, `Laptop` and `Night lamp`. **Write `script.js`** so that the switches work and the line below them is always right.

Each switch is a button with the class `.switch`. Its attribute `aria-pressed` says if it is on: `"true"` is on, `"false"` is off. The drawing of the room follows this attribute, `style.css` does that. The attribute `data-watts` holds the watts that the thing needs.

**A click on a switch**

- A switch that is off goes on, and one that is on goes off. All the other switches stay as they are.
- The name on the button stays the same: `Fan` is still `Fan`, on or off.

**The line `#power`**

- It adds up the watts of everything that is on, for example `75 W in use`.
- When everything is off, it says `0 W in use`.

Take care: when the page opens, the night lamp is **already on**, and `#power` says `5 W in use`.

**Example.** The fan needs 70 watts and the night lamp 5. Click `Fan`: it is on, and `#power` says `75 W in use`. Click `Fan` again: it is off, and the line says `5 W in use`.
