The school in Guhagar prints a plan of the week for each class. **Lay out the plans in `style.css`.** The HTML is fixed: each list `.plan` stands in a box `.scroll`. Its items come day by day, one period after the other: first five `.day` names, then the periods.

- Five equal columns, one for each day, fill the plan. The space between items is `8px`, across and down.
- An item with the class `double` lasts two periods: it is as tall as two rows and the space between them. The other items stay under their own day.
- An item with the class `wide` goes across all five days.
- A day is never narrower than `112px`. If five days do not fit, the box `.scroll` scrolls sideways by itself. The page never does, from 320 px up. If they fit, nothing scrolls.

The same rules must serve both plans: lunch and long periods come in different rows.

**Example:** in class 8 B, "Science lab" stands under Tuesday, beside "Maths" and also beside "English" in the row below. "Lunch and hand wash" goes from Monday to Friday. On a phone of 375 px each day is `112px` wide.
