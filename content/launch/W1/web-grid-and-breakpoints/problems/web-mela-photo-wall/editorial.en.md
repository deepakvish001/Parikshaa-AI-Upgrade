## The idea

A grid places its items one after the other and, by default, **never looks back**. When a big photo does not fit in the rest of a row, it goes to the next row, and the cells it skipped stay empty. One word changes that rule: `dense`. Now the grid starts looking from the top left again for every photo.

## Step by step

**1. Columns and rows.** Two columns for the phone. We do not know how many rows a wall needs, so we do not count them. We only say how high each row is that the grid makes by itself:

```css
.wall {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 180px;
  gap: 16px;
}
```

**2. The larger photos.** `big` is both wide and tall, so it stands in both rules:

```css
.wide,
.big { grid-column: span 2; }

.tall,
.big { grid-row: span 2; }
```

A `tall` photo is 180 + 16 + 180 = 376 px high, because it covers the gap too.

**3. Look at the holes.** With 4 columns, Saturday's wheel and balloon seller take the first 3 columns. The puppet show needs 2, so it moves down. The bangle stall comes after it in the HTML, so it cannot go back up, and the top right corner stays empty.

**4. Fill them.** Add one line to `.wall`:

```css
.wall { grid-auto-flow: dense; }
```

The bangle stall goes up into the corner, and a small photo fills the next hole. From 640 px we change only the number of columns:

```css
@media (min-width: 640px) {
  .wall { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
```

`dense` is not magic. It fills a hole only when a later photo is small enough. These walls have enough small ones.

## The price: the order you see is not the HTML order

On the wall, the bangle stall stands above the puppet show. In the HTML it comes after it. A screen reader and the Tab key still follow the HTML. So use `dense` **only for things whose order does not matter**, like these photos. Never use it for buttons, links, form fields, numbered steps or news by date: the focus would jump around the page, and steps would be read in the wrong order.

## Common mistakes

- **No `dense`.** Sizes and columns are right, but the walls have holes and get longer.
- **Placing photos by hand.** `grid-area: 1 / 4` for the fourth photo looks right on Saturday's wall. Sunday's wall has other photos in another order, and there it goes wrong.
- **Counting the rows.** `grid-template-rows: repeat(4, 180px)` gives only the first 4 rows a height. On a phone the wall needs 8, and the other rows are not 180 px high. On a laptop, Sunday's wall needs only 3, and an empty row stays below it.
- **Making `wide` and `big` one column on a phone.** The phone has 2 columns, and the task says these photos take both.

## The whole solution

[[code-tabs]]
