At the bus stop you have two seconds to see if your bus comes here. But this page puts the route numbers below each other, like a long bill. They should stand side by side, as on the front of a bus. **Write the CSS in `style.css`.** The HTML is fixed.

The page has three stops. In each one a dark board holds a list `.routes`, and every number in the list is a `.route`.

- The numbers of one stop stand in one row, the first number at the left.
- The space between two neighbours is `12px`.
- There is no extra space at the outer edges of the list: not before the first number, not after the last one, not above and not below.
- The same rule holds for every stop, with three numbers, two numbers or only one.
- Each number stays `60px` wide, as it is now. On a 320 px phone the row still fits.

The colours, the sizes and the board are given; keep them. The dark board is always just as big as what is in it, so any extra space shows at once.

For example: at Gandhi Chowk `12`, `27A` and `305` stand in one row. The list is then `204px` wide: three times `60px`, and two spaces of `12px`.
