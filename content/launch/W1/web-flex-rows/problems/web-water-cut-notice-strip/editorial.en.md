## The idea

A notice strip does two jobs that have nothing to do with each other. Inside, it is a **row** where one part is stretchy. Outside, it is a box that **sticks** to the top. Solve them one after the other, and each needs only a few lines.

## Step by step

**1. Make the row.** `display: flex` puts the parts side by side, and `align-items: center` puts their middles on one line. `gap` makes the space between the parts only, never at the ends:

```css
.strip {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
}
```

**2. Say who grows and who does not.** The text is the stretchy one. The icon and the button keep their own size:

```css
.strip-text { flex: 1; }
.strip-icon, .strip-button { flex: none; }
```

`flex: 1` means "take what is left". This pushes the button to the right edge without any margin. `flex: none` means "do not grow, do not shrink", so on a phone the text wraps and `Got it` stays whole.

**3. Make it stick.**

```css
.strip {
  position: sticky;
  top: 0;
  z-index: 1;
}
```

A sticky box is an ordinary box until the scroll reaches it. Then it stops `0` pixels from the top of the screen. The `z-index` keeps it over anything that comes later and has a position of its own.

## Common mistakes

- **`position: fixed`.** A fixed box leaves the page, so the heading slides up under it. You then have to guess a margin for the body, and the guess is wrong as soon as the text wraps.
- **Forgetting `top`.** Without it, `sticky` has no line to stick to, and nothing happens.
- **`justify-content: space-between` in place of `flex: 1`.** The button reaches the edge, but the text floats in the middle and does not use the free space.
- **Testing on one width only.** Pull the preview down to 320 px. That is where a part that shrinks too much shows itself.

## The whole solution

[[code-tabs]]
