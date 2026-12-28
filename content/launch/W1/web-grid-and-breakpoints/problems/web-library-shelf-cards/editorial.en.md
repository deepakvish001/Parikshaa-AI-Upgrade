## The idea

There are two layouts here, one inside the other. The shelf decides how high a card is. The card decides **what happens with the height it does not need**. The first comes free with a grid. The second is your work: all the free height goes to one place, between the note and the foot.

## Step by step

**1. The shelf.** One column needs nothing but a grid and a gap. Three columns come at 640 px:

```css
.shelf {
  display: grid;
  gap: 20px;
}

@media (min-width: 640px) {
  .shelf {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}
```

A row is as high as its highest card, and the other cards stretch to it. So the cards are already equal. But inside a short card the text still sits at the top, one part after the other, and the empty space lies under the foot.

**2. The card.** Make each card a grid too, with four rows for its four parts:

```css
.book {
  display: grid;
  grid-template-rows: auto auto 1fr auto;
}
```

`auto` rows are as high as their content: cover, title, foot. The `1fr` row takes all that is left. The note lives in that row, with its text at the top, so the space shows under it and pushes the foot down.

**3. On a phone** each card is alone in its row. There is no free height, so the `1fr` row is just as high as the note. No media query is needed for the card.

**The other way.** A flex column does the same work:

```css
.book {
  display: flex;
  flex-direction: column;
}

.foot {
  margin-top: auto;
}
```

An `auto` margin takes all the free space on its side. It also needs no list of rows: if one card has an extra line, the foot still goes to the bottom. Choose this one when the number of parts can change.

## Common mistakes

- **Only the shelf is laid out.** The boxes are equal, but the feet stand at different heights.
- **`justify-content: space-between` in the card.** It shares the free space between all four parts, so the note moves away from its title.
- **A fixed height**, such as `height: 520px`. It looks right on one screen. On a phone the short cards have a big hole, and a longer note could run out of its box.
- **`position: absolute` for the foot.** Then the card no longer counts the foot in its height. In the card with the longest note, the foot lies over the last line.

## The whole solution

[[code-tabs]]
