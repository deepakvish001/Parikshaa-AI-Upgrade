A wedding album has a `Share` button for each photo. Two items of its menu, `Send to` and `Save as`, open an inner menu of their own. **Write `script.js`.** The HTML and the CSS are fixed.

`#share` and both parent items name their menu in `aria-controls`. A closed menu has `hidden`, and its opener has `aria-expanded="false"`; for an open one it is `"true"`.

**Mouse**

- A click on `#share` or a parent item opens its menu, focus on the first item. A second click closes it.
- Only one inner menu is open at a time.
- A click outside closes everything.

**Keys in a menu**

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | next or previous item of **this** menu, going round |
| `ArrowRight`, `Enter`, `Space` on a parent item | opens its inner menu, focus on its first item |
| `ArrowLeft` in an inner menu | closes only that one, focus on its parent item |
| `Escape` | closes only the menu with the focus, focus on what opened it: the parent item or `#share` |
| `Tab` | closes everything; the focus goes on through the page |

Elsewhere `ArrowRight` and `ArrowLeft` do nothing.

**Choosing** any other item, by click, `Enter` or `Space`, closes everything and puts the focus on `#share`. `#said` shows `Copy link`, or for an inner item `Send to: Family group`. Opened again, the menu has both inner menus closed.

**Example.** In `Save as`, `Escape` leads back to `Save as`; one more `Escape` closes the menu, focus on `Share`.
