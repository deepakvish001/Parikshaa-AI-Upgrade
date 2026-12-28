## The idea

You cannot know where a row will be full. It depends on the screen, the words and the font. So do not plan the rows. Allow the browser to begin a new one whenever the next tag does not fit.

## Step by step

**1. A row that may break.**

```css
.tags {
  display: flex;
  flex-wrap: wrap;
}
```

A flex row stays **one** row by default, whatever it costs. The tags are pressed together until their words break. `flex-wrap: wrap` changes this: a tag that does not fit keeps its width and moves down to a new row. That is also why the words stay on one line.

**2. Two different spaces.** With several rows there is a space across and a space down. `gap` takes both, the rows first:

```css
.tags {
  gap: 8px 12px;
}
```

Read it as "8px between rows, 12px between the tags in a row". It lies only between things, so nothing is left over at the edges.

**3. Leave the tags alone.** Flex items do not grow unless you ask them to. `UPI` stays small, and that is right: a tag's width tells how much it says.

## Common mistakes

- **No `flex-wrap`.** On a laptop all looks well. On a phone every tag becomes a small tower of words.
- **`gap: 12px 8px`.** The order is row gap, then column gap.
- **`flex: 1` on the tags.** The last row then has one tag as long as the card.
- **Margins in place of `gap`.** `margin: 0 12px 8px 0` also puts 8px below the last row, and the card looks heavier at the bottom.

## The whole solution

[[code-tabs]]
