The town library in Satara puts its books on a page. The notes are short or very long, so the lines with copies and shelf numbers jump up and down. **Lay out the shelves and the cards in `style.css`.** The HTML is fixed: two lists `.shelf`, and in each `.book` a cover, an `h3`, a `.note` and a `.foot`.

**The shelf**

- Below `640px` the cards stand in one column. From `640px` on there are 3 equal columns, which fill the shelf.
- The space between two cards is `20px`, across and down.

**The card**

- Cards in the same row are equally high.
- The `.foot` stands at the bottom of its card, just above the card's own padding. So in one row all foot lines are in one line.
- Cover, title and note stay together at the top. Free space comes only between the note and the foot.
- The foot never covers the note.
- On a phone a card is only as high as its own content.

The page never scrolls sideways from 320 px up.

**Example:** at 1024 px, "Monsoon Kitchen" has the longest note of its row. "The Well at Kalwadi" beside it is just as high, and "2 copies left" stands in line with "1 copy left".
