## The idea

A flex row has two directions, and one property for each. `justify-content` works **along** the row, `align-items` works **across** it. The bill line and the stamp look like different tasks, but both only ask: where should things go along, and where across?

## Step by step

**1. The line.** Two children, one at each end. That is `space-between`: all the free space goes between them.

```css
.line {
  display: flex;
  justify-content: space-between;
}
```

**2. Level with the middle.** Without a word from you, children stretch to the height of the row, and their text starts at the top. A long name then has its price beside the first line. `align-items: center` puts both middles on one level.

**3. Keep them apart.** `space-between` shares out the space that is **left**. A long name takes it all, so nothing is left, and the text runs up to the price. A `gap` is taken first, before the name gets its width:

```css
.line {
  align-items: center;
  gap: 16px;
}
```

**4. The stamp.** One child, in the middle both ways:

```css
.stamp-panel {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

You never wrote how high the panel is. So it works for both bills and on the phone.

## Common mistakes

- **Only one of the two properties.** With `justify-content: center` alone, the stamp is stretched from top to bottom.
- **A fixed width for the name.** The price then stands at a place you guessed, not at the edge.
- **Pushing the stamp down with a margin.** It fits one panel, and the next bill has another height.

## The whole solution

[[code-tabs]]
