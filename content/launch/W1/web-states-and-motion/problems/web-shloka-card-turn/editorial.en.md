## The idea

A card that turns is one state, "is the back up?", shown in three ways: to the eye by turning, to the keyboard by hiding, and to a screen reader by `aria-pressed`. If one function sets all three, they can never disagree.

## Step by step

**1. Two sides, one place.** In a grid both sides can take the same cell. The cell is as high as the longer one, and the other is stretched to it. With `position: absolute` the back would not count, and a long meaning would stick out.

```css
.card { display: grid; }
.side { grid-area: 1 / 1; }
```

**2. The turn.** The back is turned by `180deg` from the start, so that after the card's own turn it reads the right way round. `transform-style: preserve-3d` keeps the two sides in one space, `backface-visibility: hidden` hides what is seen from behind, and `perspective` on the parent gives depth.

**3. Out of sight is not gone.** Tab would still go to a button on the far side. `visibility: hidden` takes it out. It changes `0.3s` late, when the card stands on its edge, so nobody sees it happen:

```css
.side { transition: visibility 0s .3s; }
```

**4. One function.** `show(turned)` sets the class and `aria-pressed`. Turning, "Next verse" and Escape all call it.

**5. The focus.** When Escape hides the back, a focused button in it would vanish with the focus. So the focus goes to "Turn the card", but only if there was something to turn back.

**6. Less motion.** Without transitions both sides change at once. Everything else stays the same.

## Common mistakes

- **Only `backface-visibility`.** It looks perfect until somebody presses Tab.
- **Not turning the back itself.** The meaning is then in mirror writing.
- **Escape that always moves the focus.** On the front it tears the reader away from where he was.

## The whole solution

[[code-tabs]]
