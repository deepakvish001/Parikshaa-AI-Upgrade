## The idea

Every line of text has an invisible ruled line under its letters: the **baseline**. When a big word and a small word share it, the eye reads them as one line. When their boxes share an edge instead, they look crooked, because a box also holds empty space below the letters, and a bigger type has more of it.

## Step by step

**1. Make the row.** The parts come side by side, start at the left, and get space only between them:

```css
.rate {
  display: flex;
  gap: 8px;
}
```

Look now: all three hang from the top, like clothes on a rope.

**2. Line up the writing, not the boxes.**

```css
.rate { align-items: baseline; }
```

The browser finds the first baseline of each item and moves the items up or down until these lines meet. It reads the real font, so the rule is right for 28, 40 and 64 px with no number from you. The padding of the `.change` box does not disturb it either: the box simply reaches a little below the line.

## Common mistakes

- **`align-items: flex-end`.** This lines up the bottoms of the boxes. A 64 px amount has more empty space below its digits than a 15 px unit, so the unit sinks.
- **`align-items: center`.** Good for an icon beside a text. Here the small words float at half height.
- **Repairing it with a margin.** `margin-bottom: 2px` may look perfect on the onion card. On the tomato card it is wrong, and with another font it is wrong everywhere.
- **`justify-content: space-between`.** The unit moves away from its number, and the two are no longer read together.

## The whole solution

[[code-tabs]]
