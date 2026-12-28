A puja store in Nashik has a menu in its top bar. Somebody gave it `z-index: 9999`, and it still opens behind the products. **Finish the menu in `style.css`.** You may change any rule there. The HTML and `menu.js` are fixed: the script sets `aria-expanded` on `.menu-button` to `true` or `false`, and Escape closes the menu.

**Open and closed**

- `aria-expanded="false"`: `.menu` is not seen, and Tab goes from the button straight to "Basket (2)".
- `aria-expanded="true"`: `.menu` is seen, and Tab goes from the button to its first link.

**Its place, on every screen**

- `.menu` is `260px` wide. It begins `8px` below the button, and their left edges are in line.
- Opening it moves nothing else on the page.

**What lies on top**, from the top down:

1. `.notice`, the strip at the bottom of the screen
2. the open `.menu`
3. the cards, each with its `.badge` on its own `.picture`

No badge may show through the menu or the notice.

**The cards keep their look:** `.festive` stays tilted, and the picture in `.sold-out` keeps its opacity of `0.55`.

For example: on a phone 320 px wide the open menu lies over the first card. All five links can be pressed, and the "Bestseller" badge does not cover "Lakshmi puja".
