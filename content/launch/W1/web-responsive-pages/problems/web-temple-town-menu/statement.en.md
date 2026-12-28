Pilgrims open the Kapilghat page on a phone in the queue, and on a computer at home. The same five links must suit both. **Write the menu in `style.css` and `menu.js`.** The HTML is fixed: `.top` holds the town name `.town`, the button `.menu-button`, and right after it the list `.menu`.

The button's `aria-expanded` is the state: `"true"` when the menu is open, `"false"` when it is closed. It starts closed.

**Less than 760px wide**

- The button is seen. Each click on it opens or closes the menu.
- Open: the links stand one below the other, below the button, each at least `44px` high. They may push the page down or lie over it.
- Closed: no link is seen, and the `Tab` key stops on none.
- Choosing a link closes the menu, and the page still goes to that section.
- `Escape` closes an open menu wherever the focus is, and puts the focus on the button. With the menu closed it does nothing.
- Nothing else closes it.

**760px or wider**

- The button is not seen. The links always stand in one row in the header, right of the town name.
- An open menu becomes closed when the page grows to this width, and is still closed when the page is narrow again.

The page never scrolls sideways, from 320px up.

**Example:** open the menu on a phone and turn it, so the page is 800px wide: five links in a row. Turn it back: only the button.
