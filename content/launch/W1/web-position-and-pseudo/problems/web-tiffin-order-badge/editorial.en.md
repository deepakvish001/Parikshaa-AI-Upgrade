## The idea

Two elements work together. The badge leaves the normal flow, and the box says: "measure from me". Then two numbers put the badge on the corner.

## Step by step

**1. Lift the badge out.**

```css
.count { position: absolute; }
```

An absolute element takes no room any more. That is why a box with a badge becomes as high as the one without.

**2. Give it something to measure from.** An absolute element looks up through its ancestors for the nearest one that has a position. If there is none, it uses the page, and all the badges lie on top of each other in the page's corner. So:

```css
.tiffin { position: relative; }
```

This moves nothing. It only makes the box the frame for the badge inside it.

**3. Place it.** `top: 0; right: 0` would put the badge exactly inside the corner. A minus value pushes it out over the edge:

```css
.count {
  top: -10px;
  right: -10px;
}
```

**4. Why `right` and not `left`?** The side you name is the side that stays. With `right`, the right edge is held and a longer number grows to the left. With `left`, the badge `108` would grow away from the box, and on a phone out of the screen.

## Common mistakes

- **`position: relative` on the badge.** It moves 10px from where it stood, under the text, and its room there stays taken.
- **A fixed `width: 28px`.** It makes a fine circle for `3`, but `108` spills over. `min-width` gives both.

## The whole solution

[[code-tabs]]
