## The idea

Mostly a parent tells a child something through props. "Go one line on" is different: it is not a fact, it is an order, given once. For orders a parent may hold a `ref`, and `useImperativeHandle` decides what that `ref` holds: four functions here, and not the element. The desk can ask for a line. It cannot empty the box or change its style by mistake.

## Step by step

**1. The present line is state of the box.** Another scene must start afresh, so the outer component gives the inner one `key={props.scene.id}`.

**2. Count from the newest value.**

```jsx
const next = () => setNow((at) => Math.min(at + 1, lines.length - 1));
```

Skip two calls `next` twice before React draws again. `now` is the same number in both calls; `at` is not.

**3. Hand out the functions.**

```jsx
useImperativeHandle(ref, () => ({ next, back, toStart, toRole }));
```

**4. The next line of a role.** Take one step first, then look. `% lines.length` leads from the end to the start. `some` has said before that there is such a line, so the loop ends.

**5. Scroll the box, not the page.** `items` is a list of refs, one element for each line. The box moves only if the line's top is above the part in view, or its bottom below it. `scrollIntoView` would be shorter, but it also scrolls everything around the box.

**6. Keys.** The browser scrolls a box with the arrows by itself. `preventDefault` stops that, so a key only moves the line.

`onLine` stands in an effect, because the number is known only when all calls of one press are counted.

## Common mistakes

- **Giving the element away.** Then every parent can do anything, and you can never change the inside of the box.
- **`setNow(now + 1)`.** Skip two goes one line on.
- **Looking from the present line.** Go to role finds the line it stands on and never leaves it.
- **`scrollIntoView`.** On a small screen the page jumps, and the desk is gone.

## Think further

Scroll the box by hand at line 1 and press **To the start**: the number does not change, so nothing is drawn and the box stays. How would you bring the line back?

## The whole solution

[[code-tabs]]
