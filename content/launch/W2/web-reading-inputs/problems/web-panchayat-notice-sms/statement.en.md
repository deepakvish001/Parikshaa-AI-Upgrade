The village panchayat sends its notices by SMS, and one SMS holds 160 characters. The clerk wants to see while writing how much room is left. **Write `script.js`.**

The page has the text box `#notice` (Notice), the line `#left`, the button `#send` (Send) and three buttons `.template` with ready notices.

**The line `#left`**

- Up to 160 characters it says how many more fit: `160 left`, `12 left`, `0 left`.
- Over 160 it says by how many: `3 too many`. Only then `#left` has the class `over`, which makes it red.
- Every character counts, spaces too.

**The Send button**

- It is `disabled` when the notice is over the limit, and when it is empty or holds only spaces. In every other case it can be pressed, also with exactly 160 characters. The sending itself is not your work.

**The ready notices**

- A click on a `.template` button puts the text of its `data-text` into the box, in place of what was there.

The line and the button are right after **each key** and after each click on a ready notice. The clerk's text is **never cut**: they shorten it themselves.

**Example.** `Meeting at 5 pm` has 15 characters: `145 left`, and Send can be pressed. `Eye camp` has 163: `3 too many`, and Send is `disabled`.
