**Change `script.js`** so that a phone shows the workshop days as a plain list. Now a phone hides the day row, so nobody can reach Day 2 and Day 3. The HTML and `style.css` are fixed.

**From 600px wide: tabs**

- `.days` has `role="tablist"` and the name `Workshop days`, each button `role="tab"` and each `.panel` `role="tabpanel"`.
- One day is open: its button has `aria-selected="true"` and `tabindex="0"`, the other two `"false"` and `-1`. Only its panel is seen.
- A click opens a day. `ArrowRight` and `ArrowLeft` open and focus the next and previous day, going round.

**Below 600px: a list**

- All three panels are seen, one below the other, each with its own heading.
- Nothing says they are tabs: no element has one of those three roles, and none has `aria-selected`.

**When the width changes** while the page is open

- The page takes the right form at once, both ways, again and again.
- The open day is remembered. At the start that is Day 1, on a phone too.
- One key press still moves by one day.

**Example.** Day 3 is open at 800px. At 599px all three days are seen. At 600px there are tabs again, and only Day 3 is seen.
