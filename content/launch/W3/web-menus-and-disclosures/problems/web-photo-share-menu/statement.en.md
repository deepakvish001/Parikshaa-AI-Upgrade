**Write `script.js`** for the `Share` menu of a photo. Two of its items, `Send to` and `Save as`, open inner menus. HTML and CSS are fixed.

`#share` and both parent items name their menu in `aria-controls`. A closed menu has `hidden`, and its opener `aria-expanded="false"`; for an open one `"true"`.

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
| `Escape` | closes only the focused menu, focus on what opened it: parent item or `#share` |
| `Tab` | closes everything; focus goes on through the page |

Elsewhere `ArrowRight` and `ArrowLeft` do nothing.

**Choosing** any other item, by click, `Enter` or `Space`, closes everything and focuses `#share`. `#said` shows `Copy link`, or for an inner item `Send to: Family group`. Reopened, both inner menus are closed.

**Example.** In `Save as`, `Escape` leads back to `Save as`; one more `Escape` closes the menu, focus on `Share`.
