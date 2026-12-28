## The idea

Every row of the table is a small contest between values: the browser works them all out and one of them wins. Which one wins changes with the screen, **without a single breakpoint**.

## Step by step

**1. A part of the screen.** `1vw` is one hundredth of the screen's width. So `8vw` is 64px on a screen of 800 px, 25.6px on a small phone of 320 px and 152px on a screen of 1900 px. The middle is good, both ends are not.

**2. Two ends for the title.** `clamp` takes the lower end, the wish and the upper end, in this order:

```css
.title {
  font-size: clamp(36px, 8vw, 96px);
}
```

The title grows from a width of 450 px (where 8% is 36px) to 1200 px (where 8% is 96px). Outside that it stands still.

**3. "At least" for the sides.** The larger of two values never falls below either of them:

```css
.poster {
  padding-inline: max(20px, 5vw);
}
```

Up to 400 px the 20px win, then the 5%. `padding-inline` is left and right in one line.

**4. "At most" for the box.** The smaller of two values never passes either of them:

```css
.facts {
  width: min(100%, 640px);
}
```

`100%` is the space inside the poster. When it is less than 640 px, it wins, and the box fits a phone.

## Common mistakes

- **`max` and `min` the wrong way round.** "At most 640px" sounds like `max`, but `max(100%, 640px)` takes the larger one. On a tablet the box fills the poster. On a phone it is 640 px wide and the page scrolls sideways. `max-width: 640px` is the property for that thought, and it is a right answer here too.
- **`vw` without a lower end.** Looks fine on the laptop where it was written. At 320 px the title is hard to read and the text touches the edge.
- **Steps with media queries.** Three sizes are right on three screens. Everywhere between them the title is too large or too small.
- **Forgetting people who enlarge text.** `vw` does not follow the text size a reader has chosen. In your own work a mix such as `clamp(2.25rem, 1rem + 6vw, 6rem)` grows with both.

## The whole solution

[[code-tabs]]
