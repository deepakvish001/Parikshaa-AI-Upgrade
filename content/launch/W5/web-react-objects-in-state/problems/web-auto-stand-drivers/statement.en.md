At the Station Road stand the first auto in the line takes the next passenger. The buttons do nothing yet. **Make the component `Stand` in `stand.jsx` work.** The other files are fixed. Keep the texts, the classes and the ids `count` and `panel`.

- **A driver's name** opens that driver in `#panel`. Their button has `aria-pressed="true"`, all others `"false"`. With nobody open, the panel says `Choose a driver`.
- **Trip done** adds one trip and sends the driver to the end of the line. Whoever was open stays open; if nobody was, nobody opens.
- **Go off duty** in the panel becomes **Go on duty**, and back. The place in the line stays. **Trip done** is disabled for a driver who is off duty.
- **Leaves the stand** takes the driver out of the line and closes the panel.
- The line and the panel always say the same about a driver: `On duty, 1 trip` or `Off duty, 3 trips`.
- `#count` counts the autos in the line: `Autos: 5, on duty: 4`.
- **New day** brings back the line as in `drivers.js`, with nobody open.

**Example.** Open Salim Khan: the panel says `On duty, 2 trips`. Click his Trip done: he stands last in the line, and the panel still shows him, now with `On duty, 3 trips`.
