At Sharma Gas Agency you type your consumer number and book a cylinder. The booking works, but its messages go into a silent paragraph, `#note`. Someone who listens to the page hears nothing. **Change `index.html` and `script.js`** so that every message is heard.

The dark box, `What is heard`, is a small model of a screen reader. It knows only the regions that are in the HTML, and not hidden, when the page opens. It says a region when its text changes.

**Two regions instead of `#note`**

- `#done` has `role="status"`: good news waits until the reader is free.
- `#problem` has `role="alert"`: a refusal interrupts.
- Both are in `index.html`, empty and not hidden. The script only changes their text.

**What they say**

| What happens | Region | Text |
|---|---|---|
| a booking | `#done` | `Booking 1 is done for 482913` |
| not exactly 6 digits | `#problem` | `Try 1: the number needs 6 digits` |
| right number, but none left | `#problem` | `Try 1: no cylinder is left today` |

- When one region speaks, the other is emptied.
- The same mistake twice must be heard twice. So each refusal in a row counts up, whatever its reason: `Try 1`, `Try 2`. After a booking the tries start from `1` again.

**Example.** An empty field, two clicks on `Book a cylinder`: `#problem` says `Try 1: …`, then `Try 2: …`. Type `482913` and book: `#problem` is empty and `#done` speaks.
