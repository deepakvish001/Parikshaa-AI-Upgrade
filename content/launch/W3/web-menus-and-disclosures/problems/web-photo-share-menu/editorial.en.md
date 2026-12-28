## The idea

There are three menus and three openers here, and they all obey the same rules. So do not write code for "the menu" and other code for "the submenu". Write functions that take **any** menu, and let the HTML say who belongs to whom: `aria-controls` leads from an opener to its menu, and back.

## Step by step

**1. Whose item is it?** An inner menu stands inside the outer one. A plain search in the outer menu therefore finds the inner items too, and the arrows would walk into hidden places. Keep only those whose nearest menu is this one:

```js
function itemsOf(menu) {
  return [...menu.querySelectorAll('[role="menuitem"]')].filter((item) => item.closest('[role="menu"]') === menu);
}
```

**2. Closing goes inwards.** A closed menu must not keep an open one inside it, or the user finds it open next time.

```js
function close(menu) {
  closeInside(menu);
  menu.hidden = true;
  openerOf(menu).setAttribute("aria-expanded", "false");
}
```

**3. Opening closes the neighbours first.** `open` looks at the menu around the opener and closes what is open inside it. This is for the mouse: a click can go from an open `Send to` straight to `Save as`.

**4. One listener for the keys.** A key pressed in an inner menu rises through the outer one. Two listeners would both answer, and one `Escape` would close two menus. With a single listener on `#share-menu`, the question is only: **which menu holds the focus?**

```js
const menu = item.closest('[role="menu"]');
```

`Escape` closes that menu and focuses its opener. For an inner menu the opener is the parent item, for the outer one it is `Share`. The same two lines are right for both.

**5. Choosing.** Read the texts first, then close from the outermost menu, then focus `Share`. The hidden item cannot keep the focus.

## Common mistakes

- **`Escape` closes everything.** The user wanted one step back and has to begin again.
- **All items in one list.** From `Send to`, `ArrowDown` tries to focus a hidden item, and nothing moves.
- **One variable for "the submenu".** It works with one parent item. With two, `Save as` opens the friends' list.
- **Only the outer menu is hidden at the end.** On the next click on `Share`, an inner menu is open already.

## The whole solution

[[code-tabs]]
