## The idea

You choose a design with the text you have today. Tomorrow the text is longer, the screen narrower, or the letters bigger. So for a box that holds text, never say how high it **is**. Say how high it is **at least**. A box that holds no text is different: nothing in it can grow, and there an exact height is right.

## Step by step

**1. The panels get a least height.**

```css
.panel {
  min-height: 240px;
}
```

The browser first works out the height the text needs. If that is less than 240 pixels, it takes 240. If it is more, it takes what the text needs. Padding and border are part of the 240 here, because the page uses `box-sizing: border-box`.

**2. The opening works the same way.** On a laptop its text needs less than 260 pixels. On a phone the lines break more often, the text grows downwards, and now the box grows with it.

**3. The flowers need an exact height.** Their box is empty, so on its own it is 0 pixels high and the painted background has no place to show. `height: 40px` gives it one, and no text can ever push it.

## Common mistakes

- **A bigger `height`.** 420 pixels hold today's text. The short panels look empty, and the next long text spills again.
- **Hiding what does not fit.** The page looks tidy, and guests miss the last lines.
- **`max-height` for `min-height`.** The names are easy to mix up. Read them aloud: "at most", "at least".
- **Taking the height away.** Nothing spills, but the short panels shrink and the row looks uneven.
- **Testing with one text only.** Try one line, ten lines and a narrow screen before you call a box done.

## The whole solution

[[code-tabs]]
