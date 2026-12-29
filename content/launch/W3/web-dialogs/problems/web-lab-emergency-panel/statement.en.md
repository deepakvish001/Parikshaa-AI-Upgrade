**Write `script.js`** for the panel `#panel`, which shows first steps after a lab spill. The red `Call the guard` button in the top bar must work at **every** moment, so a modal `<dialog>` cannot be used. HTML, CSS and `guard.js` are fixed.

**Opening**

- A click on a `Spill here` button shows the panel (remove `hidden`). `#where` says the button's `data-bench`, for example `Bench 2`.
- Focus goes to `Gloves are on`.

**While open**

- `#help`, holding the guard button, works as before. A click there does not close the panel.
- **Everything else** outside the panel (the list, `Timetable`, `Lab rules`) stays visible and not `disabled`, but takes no click and no focus, and a screen reader skips it. Trying to focus such a link or button leaves focus where it was. Clicking a `Spill here` does not change `#where`.
- `Tab` goes round: `Gloves are on`, `Windows are open`, `Close`, `Call the guard`, and again. `Shift+Tab` goes the other way.

**Closing**

- `Close` (`#close`) and `Escape` close the panel, `Escape` also while focus is on `Call the guard`.
- Focus goes back to the button that opened the panel, and the whole page works again.

**Example.** From `Close`, `Tab` goes to `Call the guard`. There `Escape` closes the panel.
