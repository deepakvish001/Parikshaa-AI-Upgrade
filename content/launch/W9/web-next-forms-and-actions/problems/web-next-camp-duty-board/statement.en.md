Volunteers pick their duties on a board. The server needs a moment for each change, and until then the page looks dead. Finish `components/duty-board.tsx`. The action `setDuty(id, join)` is ready: it gives `null` when the change went well, or a sentence for the volunteer.

Each duty is one `<li>` with a `<p>` and a button:

- The `<p>` reads `Water table: 2 of 4`. A duty that is yours (`mine`) ends with `, with you`.
- The button is **Join**, **Leave** for your own duty, or **Full**, which is disabled, when no place is left. Its accessible name also holds the duty, for example `Join Water table`.

What a press does:

- **At once** the row shows how it will be, with ` (saving…)` at the end. The number, `, with you` and the button's word are new, and that button is disabled.
- **If it went well**, only ` (saving…)` goes.
- **If the server says no**, the row shows what the server has now, and its sentence stands in an element with `role="alert"` until the next press.
- Two duties can be pressed one right after the other. Neither disturbs the other.

**Example.** `Join Water table` gives `Water table: 3 of 4, with you (saving…)`, then `Water table: 3 of 4, with you`. At the registration desk the board says `Registration desk: somebody was faster.`, and the row `Registration desk: 3 of 3`.
