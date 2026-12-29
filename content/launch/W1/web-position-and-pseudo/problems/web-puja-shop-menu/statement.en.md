**Finish the menu in `style.css`.** You may change any rule there. The HTML and `menu.js` are fixed: the script sets `aria-expanded` on `.menu-button` to `true` or `false`, and Escape closes the menu. Now the menu has `z-index: 9999` and still opens behind the products.

**Open and closed**

- `aria-expanded="false"`: `.menu` is not seen, and Tab goes from the button straight to "Basket (2)".
- `aria-expanded="true"`: `.menu` is seen, and Tab goes from the button to its first link.

**Place, on every screen**

- `.menu` is `260px` wide. It begins `8px` below the button, their left edges in line.
- Opening it moves nothing else.

**What lies on top**, from the top down:

1. `.notice`, the strip at the bottom of the screen
2. the open `.menu`
3. the cards, each with its `.badge` on its own `.picture`

No badge may show through the menu or the notice.

**Cards keep their look:** `.festive` stays tilted, and the picture in `.sold-out` keeps opacity `0.55`.

For example: on a 320 px phone the open menu lies over the first card. All five links can be pressed, and the "Bestseller" badge does not cover "Lakshmi puja".
