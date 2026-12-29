**In `style.css`, set `overflow-x: auto` on `.table-box`, `overflow-y: auto` with a height limit on `.raids`, and let long words break in `.cheer`.**

- `overflow-x` (sideways) and `overflow-y` (up and down) say what a box does with content too big for it: `visible` spills, `hidden` cuts off, `scroll` always shows a scrollbar, `auto` only when needed.
- `overflow-wrap: break-word` lets a word break when it is longer than a whole line.

1. **Table.** It keeps its full width and scrolls sideways inside its own `.table-box`. Where it fits, there is no scrollbar.
2. **Raids.** A `.raids` list is never taller than `260px`; the rest scrolls inside it. A short list is only as tall as its raids.
3. **Shouts.** A very long word in a `.cheer` goes on in the next line, and nothing is cut off. Ordinary words stay whole.

The page itself never scrolls sideways, from 320 px up. "Show Karnal too" and "Add a raid" add more; the rules hold there.

Example: "Last five minutes" has 2 raids and is short. Press "Add a raid" 8 times, and it stops growing at `260px`.
