Raat Din Medical sends medicines at midnight. Half asleep, nobody should have to search for the total or the button. **Lay out the order page in `style.css`.** The HTML is fixed: `.order` holds the list `.items` and the `.bar` with `.total` and the button `.place`.

**Less than 880px wide**

- The bar always stands at the bottom of the screen, also before scrolling, and touches both side edges. If the page is shorter than the screen, it may stand right under the list.
- Total on the left, button on the right, in one row.
- At the end of the page the whole last item is above the bar. Moving through the page with the `Tab` key, the item with the focus is never behind it.
- Rounded screens lose a strip at the bottom. The bar's bottom padding is `12px` plus `env(safe-area-inset-bottom, 0px)`.

**880px or wider**

- The bar is a box on the right of the list: `300px` wide, `24px` from it, its top level with the first item, the button below the total.
- While the list scrolls, the box stays `24px` from the top of the screen.

**On paper**, inside `@media print`: black text on white. `.shop-menu` and all buttons are gone. The total stands once, below the list, and `.printed-line` is seen.

The page never scrolls sideways, from 320px up.

**Example:** on a 375px phone, scroll to the end: `Night delivery` is fully seen, and the bar with `₹522` is below it.
