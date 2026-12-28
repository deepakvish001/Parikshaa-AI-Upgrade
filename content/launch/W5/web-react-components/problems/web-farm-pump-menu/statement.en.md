A farmers' cooperative runs its pumps from one page. Each has an `Actions` button, but no menu opens. **Write `ActionMenu` in `action-menu.tsx`.** The other files are fixed; the props are in `menu-types.ts`.

**The button** keeps its name, `label`. It has `aria-haspopup="menu"`, and `aria-expanded` is `"true"` while the menu is open, else `"false"`.

| On the button | |
|---|---|
| click, `Enter`, `Space`, `ArrowDown` | opens the menu, focus on the first item |
| `ArrowUp` | opens it, focus on the last item |
| click while it is open | closes it |

**The menu** has `role="menu"` and is in the page only while it is open. An `action` is a `menuitem`; a `check` is a `menuitemcheckbox` with `aria-checked` `"true"` or `"false"`. An item's name is its label.

| In the menu | |
|---|---|
| `ArrowDown`, `ArrowUp` | next or previous item, going round |
| `Escape` | closes, focus on the button |
| `Tab` | closes, focus on the next element of the page |
| click outside | closes; one click on another pump's button also opens that menu |

**Choosing** by click, `Enter` or `Space`

- An action calls `onSelect` and closes the menu, focus on the button.
- A check calls `onChange` with the new state. `Enter` also closes the menu, focus on the button; a click or `Space` leaves it open, focus on the item.
- A `disabled` item has `aria-disabled="true"`. The arrows reach it. Choosing it changes nothing: the menu stays open, focus on it.

After `Remove pump` the page moves the focus: to the next pump's button, else the one before, else the heading `No pumps left`.

Submit does not pass with a type error.

**Example.** Choose `Stop` for `North well`: `#note` says `North well is stopped`, and the first item is now `Start`.
