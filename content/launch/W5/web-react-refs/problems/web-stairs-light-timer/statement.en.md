The hostel wants to save power on its stairs. Each floor has one light, a switch, and a **Keep on** button for the day somebody carries a cupboard up. Now a lit light burns for ever, and nobody counts. **Change `stair-light.jsx`.** The other files are fixed. Keep the names of the buttons, the texts, the classes and the ids.

- **Switch.** The light is on at once. It goes off by itself `LIGHT_TIME` after the press. That is 1500 milliseconds and stands in `times.js`.
- **Switch while it is on.** The time starts again, so the light goes off 1500 milliseconds after the **last** press.
- **Keep on.** The light is on, dark or lit before, and no longer goes off by itself, whatever was pressed before. The next press on the switch gives it the usual 1500 milliseconds again.
- **`Presses: 0`** counts every press on this floor's switch, at once, also while the light is on. Keep on is not counted.
- Each floor works for itself.

The line above the buttons says `The light is on` or `It is dark`, as now.

**Example.** Press the switch of the ground floor, and again 1 second later. 1 second after that the light is still on, and the page says `Presses: 2`. Then it goes dark.
