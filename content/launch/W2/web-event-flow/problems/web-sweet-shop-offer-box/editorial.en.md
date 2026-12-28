## The idea

Every click goes up to `document`. So one listener there hears clicks from everywhere, and only has to ask: did this click pass through the box? Nobody needs to stop an event for that.

## Step by step

**1. One function for both states.** `hidden` and `aria-expanded` always change together:

```js
function setOpen(open) {
  box.hidden = !open;
  button.setAttribute("aria-expanded", String(open));
}
```

**2. Ask for the way of the click.** `event.composedPath()` is the list of all elements the click goes through, from the innermost up:

```js
const path = event.composedPath();
if (!path.includes(box) && !path.includes(button)) setOpen(false);
```

The list is made when the click starts. `Next offer` may be thrown away on the way, but the box is still in it.

**3. Leave out the button.** It has a listener of its own, and the same click arrives at `document` a moment later.

**4. `Escape`.** Listen for `keydown` on `document`. If the box is open, close it and call `button.focus()`. Otherwise the focus would be lost with the hidden box.

## Common mistakes

- **`stopPropagation` on the button and the box.** The box behaves, but `visits.js` hears 1 click where there were 3. You cannot know who else listens further up, so stopping an event is seldom right.
- **`box.contains(event.target)`.** When `document` asks, the old `Next offer` is no longer in the box. The answer is `false`, and the box closes at every new offer.
- **The button counted as outside.** It opens the box, and the same click closes it at once.
- **`Escape` without a look at the box.** The focus then jumps to the button although nothing was open.

## The whole solution

[[code-tabs]]
