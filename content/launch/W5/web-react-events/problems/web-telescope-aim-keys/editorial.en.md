## The idea

A key handler gets the event object, and everything we need is in it. `event.key` is the name of the key, `event.shiftKey` says if Shift was held, and `event.target` is the element where the key was pressed. The handler first asks "is this key mine?". Only then does it act.

## Step by step

**1. Say what each arrow means.** A small object is shorter than four `if`s:

```jsx
const steps = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
```

**2. Leave the keys that are not ours.** Keys travel up like clicks, so the panel also hears those from the field. `event.currentTarget` is the panel, and for a key from the field the target is another element.

```jsx
const step = steps[event.key];
if (!step || event.target !== event.currentTarget) return;
```

**3. Stop the slide, then move.** The browser scrolls the page with the arrow keys. We stop that, for our keys alone.

```jsx
event.preventDefault();
const size = event.shiftKey ? 5 : 1;
onMove(step[0] * size, step[1] * size);
```

## Common mistakes

- **No `preventDefault()`.** The telescope turns, and the page slides away under it.
- **`preventDefault()` for every key.** Tab is stopped too, and a person with a keyboard cannot leave the panel.
- **No look at the target.** Arrows in the note turn the telescope.
- **The right lines in the wrong order.** If `preventDefault()` comes before the look at the target, the aim is safe, but the caret in the note does not move.

## The whole solution

[[code-tabs]]
