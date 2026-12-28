## The idea

Undo needs the patterns that were there before. Redo needs the patterns that you took back. So the state has three parts: `past`, the `cloth` you see, and `future`. A step never changes a pattern. It makes a new one and puts the old one into `past`.

## Step by step

**1. One state for all three,** since they always change together:

```jsx
const start = { past: [], cloth: emptyCloth, future: [] };
```

**2. One function for each new step.** The empty `future` is the rule that a new step drops what could be redone:

```jsx
setHistory({ past: [...past, cloth], cloth: next, future: [] });
```

`stitch` and `clear` first ask whether anything changes. If not, they do not call `step`, and Redo stays.

**3. Undo moves one pattern along.** The last of `past` comes back, and the pattern of now becomes the first of `future`:

```jsx
setHistory({ past: past.slice(0, -1), cloth: past.at(-1), future: [cloth, ...future] });
```

Redo is the same in the other direction. The buttons are disabled when `past` or `future` is empty. That is worked out, not kept.

**4. One square for Tab.** `stop` is the number of that square. It gets `tabIndex` 0, all others -1. A square with -1 cannot be reached by Tab, but `focus()` still works on it. The arrow keys use that.

**5. Save the focus.** A disabled button cannot take a key. When Undo takes the last step, `past.length` is 1, and we send the focus to the square at `stop`.

## Common mistakes

- **`cloth[square] = colour`.** Then `past` holds the same array again and again. Undo gets enabled, but it changes nothing.
- **`future` is not emptied.** After Undo and a new square, Redo brings back a pattern without that square.
- **Each click is a step.** Click a red square in red, and the next Undo seems to do nothing.
- **The focus is forgotten.** Someone at the keyboard presses Enter on Undo, the button goes grey, and the arrow keys are dead.

## The whole solution

[[code-tabs]]
