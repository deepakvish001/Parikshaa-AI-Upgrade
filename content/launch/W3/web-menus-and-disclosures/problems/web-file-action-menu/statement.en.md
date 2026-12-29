**Write `script.js`** so that each file's three-dot button opens its menu. HTML and CSS are fixed.

Each `.file` has a button `.actions` and its own `.menu` with `role="menu"`; items are buttons with `role="menuitem"`. `hidden` on the menu and `aria-expanded` (`"true"` or `"false"`) on the button always agree. At most one menu is open.

**On the button**

| Key or mouse | |
|---|---|
| click, `Enter`, `Space`, `ArrowDown` | opens the menu, focus on the **first** item |
| `ArrowUp` | opens the menu, focus on the **last** item |
| click while open | closes it |

**In the open menu**

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | next or previous item, going round |
| `Home`, `End` | first or last item |
| a letter, small or capital | the **next** item starting with it, going round; if none, nothing changes |
| `Escape` | closes, focus on the button |
| `Tab` | closes, and focus goes on through the page as usual |

**Choosing** an item by click, `Enter` or `Space`: `#said` shows action and file, like `Rename: Lab readings`, the menu closes, and focus is on the button. A click outside closes the menu too.

**Example.** In the first menu focus is on `Open`. `d` goes to `Download`, again to `Duplicate`, then `Delete`, then `Download` again.
