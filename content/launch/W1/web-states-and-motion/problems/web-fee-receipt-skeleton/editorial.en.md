## The idea

An empty line has no height. When its text comes, it grows, and everything below is pushed down just as somebody wants to press it. So the waiting page must already have the size of the finished one. The grey lines are what fills that size, and `aria-busy` is the one switch for all of it.

## Step by step

**1. Tie everything to the state.** Each selector starts with the receipt that is waiting. When the script writes `"false"`, no rule fits any more, and nothing has to be undone.

```css
#receipt[aria-busy="true"] .value {
  min-height: 24px;
  color: transparent;
  background-color: rgb(221, 228, 217);
}
```

**2. The right heights.** `base.css` gives the line heights: `24px` for a line, two of them for `#address`, `40px` for `#total`. Those two get a rule of their own.

**3. The band.** `::after` lies over the line with `inset: 0`. `translateX(-100%)` is its own width to the left, `translateX(100%)` its width to the right. For that the line needs `position: relative`, and `overflow: hidden` to cut the band off.

**4. The old text.** At the second request the last receipt is still in the page. `color: transparent` hides it and leaves the grey alone; `visibility: hidden` would take away both.

## Common mistakes

- **`[aria-busy="true"] .value` alone.** It weighs less than `#total` in `base.css`, so the old total stays green on grey. With `#receipt` in front your rule wins.
- **One height for all.** The address and the total are too short, and the page jumps after all.
- **The band on `.value` in general.** It goes on running over the finished receipt.

On a real site, also stop the band for visitors who asked for less motion.

## The whole solution

[[code-tabs]]
