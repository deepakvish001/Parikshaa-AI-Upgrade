A study group shares its files, and each file has a button with three dots for its actions. The menus are in the HTML, with their roles, but nothing opens. **Write `script.js`.** The HTML and the CSS are fixed.

Each `.file` has a button `.actions` and a `.menu` of its own with `role="menu"`; the items inside are buttons with `role="menuitem"`. `hidden` on the menu and `aria-expanded` (`"true"` or `"false"`) on the button always say the same. At most one menu is open.

**On the button**

| Key or mouse | |
|---|---|
| click, `Enter`, `Space`, `ArrowDown` | opens the menu, focus on the **first** item |
| `ArrowUp` | opens the menu, focus on the **last** item |
| click while the menu is open | closes it |

**In the open menu**

| Key | |
|---|---|
| `ArrowDown`, `ArrowUp` | next or previous item, going round at the ends |
| `Home`, `End` | first or last item |
| a letter, small or capital | the **next** item that starts with it, going round; if there is none, nothing changes |
| `Escape` | closes, focus on the button |
| `Tab` | closes, and the focus goes on through the page as usual |

**Choosing** an item by click, `Enter` or `Space`: `#said` shows the action and the file, like `Rename: Lab readings`, the menu closes, and the focus is on the button. A click outside closes the menu too.

**Example.** In the first menu the focus is on `Open`. `d` goes to `Download`, `d` again to `Duplicate`, then to `Delete`, and then to `Download` again.
