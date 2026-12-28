## The idea

A grid can also have just one column and one row. Then it is a box that knows how to place what is inside it. Here every `.cell` is such a small grid, and its stamp is the only item.

Two properties do the work. `place-items` sits on the **parent** and speaks for all its items. `place-self` sits on **one item** and answers for that item alone.

## Step by step

**1. Put every stamp in the middle.**

```css
.cell {
  display: grid;
  place-items: center;
}
```

`place-items` is short for two properties: `align-items` (up and down) and `justify-items` (left and right). One word sets both. The stamps have a given width and height, so nothing stretches them, and it does not matter how large a stamp or its cell is.

**2. Let the sold one stand elsewhere.**

```css
.sold {
  place-self: end;
}
```

`end` in both directions is the bottom right corner on a page that is read from left to right. All other stamps still follow the cell.

## Why not `place-content` or `justify-content`?

From flex you know `justify-content: center`, so you may reach for it here. In a grid the names divide the work:

- `…-items` and `…-self` move an item **inside its own grid area**.
- `…-content` moves **the columns and rows themselves** inside the container.

With `place-content: center` the stamps do stand in the middle, so it looks right at first. But look at what happened. Normally the single column stretches to the width of the cell, and the single row to its height. With `place-content: center` they shrink to the size of the stamp, and this small area moves to the middle. Now `place-self: end` puts the sold stamp at the end of an area exactly as large as the stamp. Nothing moves.

The browser's grid inspector shows these lines. It is the quickest way to see where an item has room.

## Common mistakes

- **`place-content` on the cell.** All stamps are in the middle, the sold one too.
- **Only `justify-items: center`.** It works from left to right. The stamps still stick to the top.
- **Only `justify-self: end`.** The sold stamp goes right, but stays halfway down.
- **Moving it by pixels.** `left: 64px; top: 36px` fits one stamp in one cell on one screen. The large sheet and the phone have other sizes.

## The whole solution

[[code-tabs]]
