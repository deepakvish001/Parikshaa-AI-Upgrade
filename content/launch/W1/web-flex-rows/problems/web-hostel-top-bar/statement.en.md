In Kaveri Hostel somebody logs out by mistake every evening, because `Log out` stands right beside the last link. It must stand alone at the other end of the bar. **Write the CSS in `style.css`.** The HTML is fixed.

The page shows two bars. Each `.bar` holds a `.brand`, some `.link`s and, as the last thing, a `.logout` button. The warden has three links, a student has only one. Your rules must work for both.

- Everything in a bar stands in one row, centred to the bar from top to bottom.
- The brand and the links stand together at the left. There is `12px` between two neighbours.
- `Log out` stands alone at the right end. All the free space of the bar lies just before it.
- Links and button stay as wide as their own words.
- This holds at every width from 320 px up, and the page never scrolls sideways.

The padding of the bar, `16px` left and right, is given. On a phone the word `Kaveri` is hidden, only the house stays; that is given too.

For example: in the student's bar the house and `Kaveri` come first, `Fees` 12px after them, then a wide empty part, and `Log out` ends 16px from the right edge.
