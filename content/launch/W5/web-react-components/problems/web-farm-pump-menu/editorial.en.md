## The idea

A menu has two questions: is it open, and which item has the focus? One state answers both. `active` is the place of the item with the focus, or `null` while the menu is closed. So the two answers can never disagree.

## Step by step

**1. Focus after drawing.** Right after `setActive(0)` the menu is not in the page yet, so there is nothing to focus. An effect runs when it is there:

```tsx
useEffect(() => {
  if (active !== null) menu.current?.querySelectorAll<HTMLElement>(".item")[active]?.focus();
}, [active]);
```

The arrows only change `active`. The effect does the rest.

**2. Listen outside only while open.**

```tsx
document.addEventListener("pointerdown", onPointerDown);
return () => document.removeEventListener("pointerdown", onPointerDown);
```

The page's listener does not go away with the component. The returned function takes it off when the menu closes, and also when the pump is removed. "Outside" means outside `root`, which holds the button and the menu.

**3. `Enter` is its own case.** On a button, the browser turns `Enter` and `Space` into a click. For `Run every day` they differ, so we handle `Enter` on `keydown` and stop the click with `preventDefault`. `Space` stays a click.

**4. `Tab` needs no `preventDefault`.** We close the menu and put the focus on the button. Then the browser does its usual step, from the button to the next element.

**5. Close first, then act.** `close()` comes before `onSelect()`. So when `Remove pump` makes the page move the focus, the page has the last word.

## Common mistakes

- **Only the menu counts as inside.** Pressing the open menu's button closes it, and the click that follows opens it again.
- **Every choice closes.** A person who wants to change two things must open the menu twice.
- **`disabled` on the item.** It cannot take the focus, so the arrows get stuck before it, and nobody hears that the action exists.
- **A listener that stays.** After `Remove pump` it still runs, finds no `root`, and throws an error at the next click.

## The whole solution

[[code-tabs]]
