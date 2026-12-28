The gully final went down to the last ball. **Write `script.js`** so that the commentary comes a few lines at a time. The balls are in `BALLS`, in `data.js`, the newest first (a fixed file).

**A line.** `#balls` has one `<li>` for each ball shown, in the order of `BALLS`: the over in a `<strong>`, a space and the text, like `<strong>2.3</strong> Imran to Naveen, OUT! Caught behind`. Its class is the `kind` of the ball, and it has `tabindex="-1"`.

**The button.** The page opens with five lines. `#more` adds the next five below, or fewer if fewer are left, and names that number: `Show 5 more`, `Show 3 more`. When nothing is left it is `hidden`.

**The focus.** After a click on `#more` the focus is on the first of the **new** lines, so a person with a keyboard reads on from there.

**The filter.** The radio buttons in `#filter` leave only the balls of one `kind`; `all` leaves every ball. Each change starts again with five lines and does not move the focus. If there is no such ball, `#empty` says `No ball of this kind`; otherwise it has no text.

**Example.** `Only boundaries` shows five of 8 lines and `Show 3 more`. After a click all 8 are there, the sixth has the focus and the button is gone.
