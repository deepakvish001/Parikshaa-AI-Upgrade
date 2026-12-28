## The idea

A sticky heading sticks to the edge of its **nearest scrolling box**. Usually that is the page. But `overflow: hidden` quietly makes a card into a scrolling box of its own, one that never scrolls. The heading then watches the card, which never moves inside itself, and not the page. So the fix is not in the heading. It is in the card.

## Step by step

**1. Make the heading stick.** `top` says where it stops. The blue bar covers the first `56px`, so the heading stops below it:

```css
.coach-name {
  position: sticky;
  top: 56px;
}
```

This is right, and still the heading does not stop. Worse, it slips `56px` down over the first berth. That is a clue: it measures from its card, not from the screen.

**2. Look at the parents.** Go up from the heading and search for an `overflow` that is not `visible`. The card has `overflow: hidden`. It was there for a good reason: the yellow strip has square corners, and the card cuts them off.

**3. Cut without scrolling.** `overflow: clip` cuts in the same way, but does not make a scrolling box:

```css
.coach { overflow: clip; }
```

Now the page is the nearest scrolling box, and the heading sticks.

**4. Why does S1 leave by itself?** A sticky box can never leave its parent. When the end of the card comes up, it pushes its heading along. You get "one name at a time" for nothing.

## Another right way

Remove the `overflow` line, and round what touches the corners: the heading at the top and the last berth at the bottom, `18px` each. It is more code, but it works in very old browsers too.

## Common mistakes

- **A larger `z-index`.** The heading is not hidden behind anything. It simply does not stick.
- **`top: 0`.** The heading sticks, but behind the blue bar.
- **Removing `overflow` and nothing else.** The names stick, and the yellow corners stick out of the card.
- **Rounding only the heading.** The last berth has its own background, so the bottom corners turn square.

## The whole solution

[[code-tabs]]
