## The idea

The cards never change. Only one thing changes with the screen: **how many columns the board has**. So the whole answer is one grid, and two places where its number of columns is replaced.

## Step by step

**1. Begin with the phone.** A grid with no columns given has exactly one. The gap is set once and stays true for every width:

```css
.board {
  display: grid;
  gap: 16px;
}
```

`gap` puts space between cards and nowhere else. That is why the outer edges stay clean.

**2. Add columns when there is room.** `min-width: 600px` means "600 or more", so the change comes at 600, not at 601:

```css
@media (min-width: 600px) {
  .board { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (min-width: 960px) {
  .board { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
```

`1fr` is one share of the free width. All columns get one share each, after the gaps are taken away, so they are equal and fill the board. `minmax(0, 1fr)` adds one promise: a long word cannot push its column wider than its share.

**3. Stop it from growing for ever.** On the big screen in the hall, cards of 400 px look empty:

```css
.board {
  max-width: 1120px;
  margin: 0 auto;
}
```

The `auto` margins share the space that is left, so the board stands in the middle.

**4. Equal heights cost nothing.** Grid items stretch to the height of their row by default.

## Common mistakes

- **Columns in pixels.** `repeat(4, 260px)` fits one laptop. On the next one the board has a hole on the right, or the page scrolls sideways.
- **`max-width: 600px` for the phone.** It includes 600 itself, so the tablet layout begins one pixel late. Going from small to big with `min-width` avoids this.
- **A margin on each card.** Two neighbours add up to double space, and the edges get space too.
- **`auto-fit`.** It is a good tool when any number of columns is fine. Here the task says 1, 2 or 4, and `auto-fit` gives 3 in between.

## The whole solution

[[code-tabs]]
