## The idea

Undo needs the floors that were. Redo needs the floors that you took back. So the state has three parts: `past`, the `floor` you see, and `future`. A step never changes a floor. It makes a new one and puts the old one into `past`.

## Step by step

**1. One state for all three,** since they always change together:

```jsx
const start = { past: [], floor: emptyFloor, future: [] };
```

**2. One function for each new step.** The empty `future` is the rule that a new step drops what could be redone:

```jsx
setHistory({ past: [...past, floor], floor: next, future: [] });
```

`paint` and `clear` first ask whether anything changes. If not, they do not call `step`, and Redo stays.

**3. Undo moves one floor along.** The last of `past` comes back, and the floor of now becomes the first of `future`:

```jsx
setHistory({ past: past.slice(0, -1), floor: past.at(-1), future: [floor, ...future] });
```

Redo is the same in the other direction. The buttons are disabled when `past` or `future` is empty. That is worked out, not kept.

**4. One dot for Tab.** `stop` is the number of that dot. It gets `tabIndex` 0, all others -1. A dot with -1 cannot be reached by Tab, but `focus()` still works on it. The arrow keys use that.

**5. Save the focus.** A disabled button cannot take a key. When Undo takes the last step, `past.length` is 1, and we send the focus to the dot at `stop`.

## Common mistakes

- **`floor[dot] = colour`.** Then `past` holds the same array again and again. Undo gets enabled, but it changes nothing.
- **`future` is not emptied.** After Undo and a new dot, Redo brings back a floor without that dot.
- **Each click is a step.** Click a red dot in red, and the next Undo seems to do nothing.
- **The focus is forgotten.** Someone at the keyboard presses Enter on Undo, the button goes grey, and the arrow keys are dead.

## The whole solution

[[code-tabs]]
