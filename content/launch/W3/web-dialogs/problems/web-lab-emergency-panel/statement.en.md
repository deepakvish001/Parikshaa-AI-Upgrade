After a spill in the chemistry lab, a panel shows the first steps. But the red `Call the guard` button in the top bar must work at **every** moment, and a modal `<dialog>` would block it. **Write `script.js`** for the panel `#panel`. HTML, CSS and `guard.js` are fixed.

**Opening**

- A click on a `Spill here` button shows the panel (take away `hidden`). `#where` says the button's `data-bench`, for example `Bench 2`.
- The focus goes to `Gloves are on`.

**While it is open**

- `#help`, with the guard button in it, works as before. A click there does not close the panel.
- **Everything else** outside the panel (the list, `Timetable`, `Lab rules`) stays in sight and is not `disabled`, but it takes no click and no focus, and a screen reader skips it. If a check tries to focus such a link or button, the focus stays where it was. If it clicks a `Spill here`, `#where` does not change.
- `Tab` goes round in this order: `Gloves are on`, `Windows are open`, `Close`, `Call the guard`, and again `Gloves are on`. `Shift+Tab` goes the other way round.

**Closing**

- `Close` (`#close`) and the `Escape` key close the panel, `Escape` also while the focus is on `Call the guard`.
- The focus goes back to the button that opened the panel, and the whole page can be used again.

**Example.** From `Close`, `Tab` goes to `Call the guard`. There `Escape` closes the panel.
