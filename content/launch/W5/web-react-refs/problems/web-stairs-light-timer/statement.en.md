The hostel wants to save power on its stairs. Each floor has one light, a switch, and a **Keep on** button. Now a lit light burns for ever, and nobody counts. **Change `stair-light.jsx`.** The other files are fixed. Keep the names of the buttons, the texts, the classes and the ids.

- **Switch.** The light is on at once. It goes off by itself `LIGHT_TIME` after the press: 10 seconds, from `times.js`.
- **Switch while it is on.** The time starts again, so the light goes off 10 seconds after the **last** press.
- **Keep on.** The light is on and no longer goes off by itself, whatever was pressed before. The next press on the switch gives it the usual 10 seconds again.
- **`Presses: 0`** counts every press on this floor's switch, at once, also while the light is on. Keep on is not counted.
- Each floor works for itself.

The line above the buttons says `The light is on` or `It is dark`, as now.

The button **4 seconds later** (`time.js`, read-only) moves the page's clock on, so nobody has to wait.

**Example.** Press the switch of the ground floor, and again 8 seconds later. At 12 seconds the light is still on, and the page says `Presses: 2`. At 18 seconds it goes dark.
