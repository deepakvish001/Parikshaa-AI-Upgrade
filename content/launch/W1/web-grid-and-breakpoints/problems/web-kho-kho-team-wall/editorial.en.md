## The idea

Flex thinks in one line. You put items in a row, and if they wrap, each new line is worked out on its own. A team wall has lines in both directions: rows and columns at the same time. That is what **grid** is for.

With grid you do not give each card a width. You tell the parent which columns it has, and the cards take their places in them.

## Step by step

**1. Make the wall a grid.** As with flex, one line on the parent changes how its children are placed:

```css
.wall {
  display: grid;
}
```

The page looks almost the same after this. A grid that knows nothing about columns has only one.

**2. Say which columns there are.** List their widths, one after another:

```css
.wall {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
}
```

`fr` is a new unit: one share of the free width. Three columns with one share each are equally wide. `repeat(3, 1fr)` is the short way to write the same list.

You did not say anything about rows. The first three cards fill the first row, and the fourth card begins the next one. The grid makes as many rows as it needs.

**3. Put space between the cards.** You know `gap` from flex. In a grid it works across and down:

```css
.wall {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}
```

The gap is only between cards, never at the outer edges. The grid takes the gaps away first and then shares the rest. On a wall of 960 px: 960 minus 24 is 936, and one third of that is 312.

## Common mistakes

- **`auto` in place of `1fr`.** An `auto` column begins with the width of its longest text, and only the space left over is shared equally. Vaishnavi Deshmukh has the longest name, so her column becomes the widest.
- **A margin on each card.** Two neighbours give `6px` each, so the middle looks right. But the outer cards have `6px` outside too, and the wall no longer reaches its edges.
- **Columns in pixels.** `repeat(3, 312px)` is right on one laptop. A phone does not have 960 px, so the page scrolls sideways.
- **Flex with `33.33%`.** Three of these are already the full width. The gaps need 24 px more, so the third card drops to the next line.

## The whole solution

Three lines on the parent, and nothing on the cards:

[[code-tabs]]
