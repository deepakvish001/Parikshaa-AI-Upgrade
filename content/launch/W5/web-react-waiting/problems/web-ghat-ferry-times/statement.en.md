You choose a ghat and its ferries of today come from the office. But an old answer can come last and show the ferries of another ghat, and **Try again** does nothing yet. **Change `ferry-board.tsx`** so that the board always speaks about the chosen ghat. The other files are fixed. Keep the buttons, the roles, the class `time` and the texts.

- **Choose a ghat:** the old times go at once, and an element with `role="status"` says `Asking the ferry office…` until this ghat's answer comes.
- **An answer to an earlier question changes nothing**: not times, not a failure, not before the newest one and not after it.
- **On a failure** an element with `role="alert"` says `The ferry office did not answer.` and there is a button `Try again`.
- **Try again** asks for the ghat that is chosen now. While it waits, the `alert` and the button are gone and the `status` is back.
- Another ghat, or one press of Try again, asks the office once.

In the Practice line, tick **Hold the answers**: then you decide which answer goes first and which one fails.

Submit does not pass with a type error.

**Example.** Hold the answers, choose Mill Ghat, then Fort Ghat. Let the newest through: `8:05 am`, `11:25 am`, `4:50 pm`. Now let the oldest through: nothing changes.
