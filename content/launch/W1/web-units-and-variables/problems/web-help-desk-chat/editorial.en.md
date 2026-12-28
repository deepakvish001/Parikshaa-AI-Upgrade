## The idea

Two parts of the chat have a fixed height, and the screen is different on every device. So nobody can write down the height of the list as one number. But everybody can write down **how to work it out**: the screen, less the two fixed parts.

## Step by step

**1. Let the browser subtract.** `calc()` may mix units that we cannot add up ourselves:

```css
.messages {
  height: calc(100vh - 136px);
  height: calc(100dvh - 136px);
}
```

136 is 64 for the header and 72 for the writing bar. `100vh` is the full height of the screen.

**2. Why `dvh` as well.** On many phones `100vh` is the height **without** the address bar. While the bar is there, the page is too high and the writing bar slips below the edge. `100dvh` is what can really be seen now, and it changes when the bar goes away. An old browser does not know `dvh`, skips that line and keeps the line with `vh`. This is why the newer line comes second.

**3. Let the list scroll.** A fixed height alone is not enough: the messages would run out of the box and over the writing bar.

```css
.messages { overflow-y: auto; }
```

**4. The same sum for the width.** `100%` in a width is the space inside the parent, here the row in the list:

```css
.bubble { max-width: calc(100% - 48px); }
```

Because it is a limit and not a width, "Okay." stays small.

## Common mistakes

- **No space around the minus.** `calc(100dvh-136px)` is not valid. The browser drops the whole line without a word, and the list is as long as before.
- **`min-height` for the list.** It allows more, so the list grows with the messages and nothing scrolls inside.
- **Only one fixed part taken away.** The page is then 72 px too high, and there are two scroll bars.
- **A width in per cent only.** `86%` leaves about 48 px on one phone. On a laptop the row is wider, and so is the gap.
- **`height: 100%`.** It asks for the height of the parent, and the parent asks its children. There is no number to begin with, so it has no effect.

## The whole solution

[[code-tabs]]
