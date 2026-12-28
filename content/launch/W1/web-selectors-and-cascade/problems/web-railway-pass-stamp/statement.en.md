A family keeps its train passes on one page. Three rules in `style.css` are written, but another rule wins each time and the page looks wrong. **Repair `style.css` so that the three rules win.** `base.css` is locked, but you can read it.

How the browser picks a winner:

- Count the ids in both selectors. More ids win.
- If equal, count the classes. If that is equal too, count the tags.
- If all three are equal, the rule that comes later wins. `style.css` is linked after `base.css`.

What must be true at the end:

1. A stamp with the class `expired` has `color: rgb(176, 26, 40)`. All other stamps stay green.
2. A tag with the class `first` has `background-color: rgb(246, 196, 69)` and `color: rgb(61, 42, 0)`. All other tags stay blue with white words.
3. The `em` words in a `.note` have `color: rgb(140, 30, 20)`. The `em` at the top of the page stays yellow.

You may change selectors and move rules, but do not write `!important`. The rules must also hold when "Renew pass" takes the class `expired` away, and when "Show old passes" adds more. Example: pass 4502 has a red stamp and a gold tag; after "Renew pass 4502" its stamp is green.
