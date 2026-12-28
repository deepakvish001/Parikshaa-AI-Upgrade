## The idea

A bar that is always in sight has left the page: it lies on the glass of the screen, and the page slides under it. The page does not know that. So there are three jobs: put the bar on the glass, leave room at the end of the page, and tell the browser which part of the screen is covered.

## Step by step

**1. Put the bar on the glass.** `inset` takes top, right, bottom and left. Three of them are the edges we want, and the top stays free:

```css
.bar {
  position: fixed;
  inset: auto 0 0;
}
```

A fixed box is only as wide as its content until you give it both sides. The two zeros for right and left stretch it.

**2. Leave room at the end.** A fixed box takes no space, so the page is now `72px` too short, and its last line can never come out from under the bar:

```css
body {
  padding-bottom: var(--bar-height);
}
```

**3. Tell the browser about the bar.** When Tab moves the focus, the browser scrolls only if the button is outside the screen. A button under the bar is inside the screen, so nothing moves. `scroll-padding-bottom` says "this strip does not count as visible":

```css
html {
  scroll-padding-bottom: calc(var(--bar-height) + 16px);
}
```

It stands on `html`, because `html` is what scrolls. The extra `16px` leaves room for the focus ring.

**4. One height, one place.** All rules read `--bar-height`, so the phone with its `120px` needs no new line.

## Common mistakes

- **Only `bottom: 0`.** The bar shrinks to its content and lies in the left corner.
- **Typing `72px`.** It is right on a laptop. On a phone 48 px stay covered.
- **Forgetting the keyboard.** The mouse user scrolls by hand and sees no problem. The Tab user presses a button nobody can see.
- **`position: sticky` alone.** On a tall screen the bar stops where the list ends, in the middle of the screen.

## The whole solution

[[code-tabs]]
