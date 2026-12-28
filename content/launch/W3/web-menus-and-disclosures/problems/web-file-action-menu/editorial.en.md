## The idea

In a menu the **focus itself is the state**. The item with the focus is the current one, so you need no index variable. Each key is then one question: from this item, which item is next? Write that as a function that returns an item, and the listener stays short.

## Step by step

**1. One world for each file.** The loop makes a `button`, a `menu` and a list of `items` for every file. No search goes over the whole page, so the menus cannot mix.

**2. Two small functions.** `open(item)` shows the menu and focuses the item it is given. `close()` hides the menu and **leaves the focus alone**. `Tab` and a click outside need exactly that. `Escape` and choosing add `button.focus()` themselves.

**3. Let the browser help.** `Enter` and `Space` on a `<button>` make a click. So one `click` listener covers three ways to open, and one on the menu covers three ways to choose. Only the arrows need `keydown` on the button.

**4. From a key to an item.**

```js
if (key === "ArrowDown") return items[(at + 1) % items.length];
if (key === "ArrowUp") return items.at(at - 1);
```

`items.at(-1)` is the last item, so going up from the first place goes round without more code.

**5. The letter.** Put the items in the order in which they should be asked: first those after the current one, then those from the top, the current one last. Then take the first that fits.

```js
const fromHere = [...items.slice(at + 1), ...items.slice(0, at + 1)];
return fromHere.find((item) => item.textContent.toLowerCase().startsWith(key.toLowerCase()));
```

The test `/^[a-z]$/i` lets only single letters in. `Enter` and `Escape` are keys with long names, and they must not look like an `E`.

**6. Tab.** Close the menu and do not call `preventDefault()`. The items have `tabindex="-1"`, so the browser goes to the next stop of the page by itself.

## Common mistakes

- **Searching from the top for each letter.** `d` finds `Download` every time, and `Duplicate` cannot be reached.
- **`ArrowUp` opens on the first item.** Then the last item is far away, though it was one key from the button.
- **The menu closes and the focus is on a hidden item.** The next key goes nowhere.
- **Forgetting `preventDefault()` for the arrows.** The menu works, and the page scrolls below it.

## The whole solution

[[code-tabs]]
