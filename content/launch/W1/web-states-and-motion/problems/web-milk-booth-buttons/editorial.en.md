## The idea

A button is always in some state, and the browser already knows which. A **pseudo-class** lets a rule speak about one state only. So the look at rest is written once, and each state changes just what is different.

## Step by step

**1. The mouse.** `:hover` is true for a sold-out button too, so say which buttons you mean:

```css
.order:enabled:hover { background: rgb(18, 52, 94); }
```

**2. Held down.** `:active` lasts as long as the press. A move by `transform` pushes nothing else on the page:

```css
.order:enabled:active { transform: translateY(2px); }
```

**3. The keyboard.** `:focus` is true after every focus, also after a click. `:focus-visible` is true when the browser finds that a ring helps, which for a button means the keyboard:

```css
.order:focus-visible { outline: 3px solid rgb(217, 93, 20); outline-offset: 3px; }
```

An outline takes no room, so the button beside it does not move, as it would with a `border`.

**4. Sold out.** `:disabled` sets the grey colours and the cursor. Real colours are better than `opacity: .5`, which makes the words pale and hard to read.

## Common mistakes

- **`outline: none`.** It is written to remove the ring after a click, and leaves the keyboard user lost. `:focus-visible` solves that without taking anything away.
- **Order of rules.** `.order:hover` and `.order:disabled` weigh the same, so the later one wins. With hover last, the sold-out button lights up. `:enabled` makes the order unimportant.
- **Only hover.** A phone has no mouse over anything. A hover may add something, but must never be the only sign.

## The whole solution

[[code-tabs]]
