**Write `script.js`** so that the clerk sees how much room is left in a 160 character SMS.

The page has the box `#notice`, the line `#left`, the button `#send` and three `.template` buttons with ready notices.

**The line `#left`**

- Up to 160 characters: `160 left`, `12 left`, `0 left`.
- Over 160: by how many, `3 too many`. Only then `#left` has class `over`, which makes it red.
- Every character counts, spaces too.

**Send button**

- It is `disabled` when the notice is over the limit, and when it is empty or only spaces. Otherwise it can be pressed, also with exactly 160 characters. Sending is not your work.

**Ready notices**

- A click on a `.template` button puts its `data-text` into the box, in place of what was there.

The line and button are right after **each key** and each click on a ready notice. The text is **never cut**.

**Example.** `Meeting at 5 pm` has 15 characters: `145 left`, and Send works. `Eye camp` has 163: `3 too many`, and Send is `disabled`.
