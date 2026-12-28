## The idea

Drawing the list anew is simple and safe, with one cost: the button that had the focus is gone, and the focus falls back to the page. So after each drawing, put it on the right **new** button. Remember it by what it means, the family and the action, and not by its place.

## Step by step

**1. Give rows and buttons a mark.** The row carries `data-id`, the button `data-action`. After `render` both can be found again.

**2. Focus by family and action.**

```js
if (!button.disabled) button.focus();
else row.querySelector("button:enabled").focus();
```

A `disabled` button cannot take the focus. The first enabled one in the row is then the other of `−` and `+`, because `Remove` stands last.

**3. Remove is about the place.** This family has no button any more. Note its place in the shown order first, then look who stands there now:

```js
const next = left[place] ?? left.at(-1);
```

If nobody stands there, the last one was removed, and `left.at(-1)` is the new last one. If that is missing too, the heading takes the focus.

## Common mistakes

- **Only drawing anew.** After one `+` the focus is on the page itself, and the next Enter does nothing.
- **Focus by position.** The Banerjees move from fourth to third, and the focus is on the `+` of the Sharmas. The next Enter gives the plate to the wrong family.
- **Focus on a `disabled` button.** The D'Souzas go from 2 to 1, `focus()` does nothing, and the focus is lost.
- **The end of the list forgotten.** Removing the Toppos, who stand last, leaves the focus nowhere.

## The whole solution

[[code-tabs]]
