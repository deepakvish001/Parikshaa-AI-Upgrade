A weaver puts one thread on each shuttle. On this page a click on `Red` turns the whole loom red. **Change `loom.jsx` so that every shuttle keeps its own thread.** The other files are fixed. `Loom` gets the list `shuttles`, each with an `id` and a `name`. Keep the class `thread`, the shuttles in the order of the list, and the buttons `Red`, `Indigo` and `Gold` in each.

- At the start each shuttle's `.thread` says `No thread`.
- A click on a colour changes only the shuttle it stands in: its `.thread` says the colour, for example `Red`. The others stay as they are.
- In each shuttle the button of its thread has `aria-pressed` `true`, the other two have `false`.
- Another colour takes the place of the first. A second click on the **same** colour takes the thread off: `No thread` again, no button pressed.

**Add a shuttle** is ready in `main.jsx`. It adds a `Spare shuttle` at the end, with no thread, and nothing changes in the others. Two spares have the same name, but each has its own thread.

**Example.** Click `Red` in the left shuttle, then `Gold` in the middle one. The three shuttles say `Red`, `Gold` and `No thread`.
