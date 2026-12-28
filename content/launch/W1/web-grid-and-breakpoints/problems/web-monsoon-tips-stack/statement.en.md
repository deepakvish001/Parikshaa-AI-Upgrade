Farmers open this page in the field before heavy rain. Four buttons choose a tip. **In `style.css`, show one tip at a time, and let nothing below it move.** The HTML is fixed; no JavaScript.

Each radio button `.pick` stands just before its label `.choice`. The radio `#pick-seeds` belongs to the tip `#tip-seeds`; `drains`, `lightning` and `cattle` follow the same pattern.

- **Only the tip of the checked radio is seen.** Nobody can click a link in the other three, or reach it with Tab.
- **All four tips lie on the same place** and each one fills `.tips`. `.tips` is as high as the longest tip needs, at every width from 320 px up, also while a short tip is shown. So `.help` below it never moves.
- **`.stamp`** lies on top of the tip, in the top right corner of `.tips`, and is only as large as its text. It is always seen.
- **The label of the checked radio** has the background `#f4c95d` and the text colour `#10272e`.
- **When the keyboard focus is on a radio**, its label has an outline: `3px`, solid, `#ffffff`.

Example: the page opens with Seeds. A click on Lightning shows the lightning tip, its label turns yellow, and the helpline below stays where it was.
