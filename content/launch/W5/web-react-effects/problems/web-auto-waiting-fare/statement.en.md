An auto brings you to a shop and waits outside. The driver charges for the waiting, but the meter on this page shows ₹0 for ever. **Make the component `WaitingFare` in `waiting-fare.jsx` count the waiting.** The other files are fixed. Keep the labels and the ids `charge` and `waited`.

- While the auto waits, each full minute adds **₹2**, or **₹3** when Night rate is ticked. `#charge` shows the sum: `₹6`. `#waited` shows the minutes: `0 minutes`, `1 minute`, `3 minutes`.
- The rate may change in the middle. Minutes already charged keep their price. Each later minute takes the rate that is ticked when that minute is full.
- **Stop waiting** halts both numbers. Stopped time does not count. **Start waiting** goes on from where they stood.
- **New ride** puts back `₹0` and `0 minutes`, and the auto is not waiting. Night rate stays as it is.

**The page has a clock of its own.** It stands still, and its buttons move it on by whole minutes. `setInterval`, `setTimeout` and `Date` follow it.

**Example.** Press Start waiting, then 1 minute later: `₹2` and `1 minute`. Press 1 minute later twice more: `₹6` and `3 minutes`.
