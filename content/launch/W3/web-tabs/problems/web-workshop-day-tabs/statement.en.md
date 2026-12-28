The kite workshop page has a tab for each day. On a phone `style.css` hides the row of days, so nobody can reach Day 2 and Day 3. **Change `script.js`** so that a phone shows a plain list. The HTML and the CSS are fixed.

**From 600px wide: tabs, as now**

- `.days` has `role="tablist"` and the name `Workshop days`, each button has `role="tab"` and each `.panel` has `role="tabpanel"`.
- One day is open: its button has `aria-selected="true"` and `tabindex="0"`, the other two have `"false"` and `-1`. Only its panel can be seen.
- A click opens a day. `ArrowRight` and `ArrowLeft` open and focus the next day and the one before, and go round at the ends.

**Below 600px: a list**

- All three panels can be seen, one below the other, each with its own heading.
- Nothing says that they are tabs: no element has one of those three roles, and none has `aria-selected`.

**When the width changes** while the page is open

- The page takes the right form at once, in both directions, again and again.
- The open day is remembered. When the page opens, that is Day 1, on a phone too.
- One key press still moves by one day.

**Example.** Day 3 is open at 800px. At 599px all three days can be seen. At 600px there are tabs again, and only Day 3 can be seen.
