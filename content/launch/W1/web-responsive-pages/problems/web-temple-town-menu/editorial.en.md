## The idea

One list, two shapes, one state. The list is written once in the HTML. The state, open or closed, is written once too, in `aria-expanded`. The script changes the state and never touches the look. The stylesheet decides what the state looks like, and at which width it matters at all.

## Step by step

**1. Let the CSS read the state.** The button and the list are neighbours, so `+` goes from one to the other:

```css
@media (width < 760px) {
  .menu-button[aria-expanded="false"] + .menu { display: none; }
}
```

This is the whole trick. The rule that hides the links exists only on a small screen. On a wide one the state can say what it likes, the links stay. `display: none` also takes them away from the `Tab` key and from a screen reader.

**2. Give each width its shape.** `width < 760px` and `width >= 760px` leave no gap between them, not even at 759.5px, which can happen when the page is zoomed:

```css
@media (width >= 760px) {
  .menu-button { display: none; }
  .menu { display: flex; gap: 4px; }
}
```

**3. Two small functions hold the state.** Everything else in the script calls them:

```js
const isOpen = () => button.getAttribute("aria-expanded") === "true";
const setOpen = (open) => button.setAttribute("aria-expanded", String(open));
```

**4. Close on a link.** One listener on the list is enough for all links, because a click travels up. Do not call `preventDefault()`, or the page stays where it is. Use `setOpen(false)`, not a toggle: in the wide row the menu is already closed, and a toggle would write `"true"` although nothing opened.

**5. Close on Escape, and give the focus back:**

```js
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isOpen()) {
    setOpen(false);
    button.focus();
  }
});
```

A link with `display: none` cannot keep the focus. Without `button.focus()` a keyboard user no longer sees where they are. The test `isOpen()` matters as well: Escape must not pull the focus away when nothing was open.

**6. Listen for the width, not for every resize.** A `matchMedia()` query sends `change` only when its answer changes, so once at 760px and not at every pixel:

```js
wide.addEventListener("change", () => setOpen(false));
```

## Common mistakes

- **The script sets `menu.style.display`.** An inline style is stronger than your stylesheet. Close the menu on the phone, turn it, and the wide page has no menu.
- **Only `opacity: 0`, or a panel moved out of the screen.** The eye sees nothing, but the `Tab` key walks through five invisible links. To fade the panel, change `visibility` along with `opacity`.
- **A class for the look, and `aria-expanded` forgotten.** Now there are two states and one is wrong: a screen reader says "collapsed" while the menu is open.
- **Two menus in the HTML**, one for each width. Every new link must then be added twice, and one day somebody forgets.

## The whole solution

[[code-tabs]]
