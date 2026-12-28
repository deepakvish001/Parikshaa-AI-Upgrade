## The idea

Ask one question of each part: may its width change with the screen? A route number needs the same small box everywhere. A time also needs the same room everywhere. Only the destination can use more space or live with less.

So two columns are **fixed** and one is **free**. A grid lets you write this in one line, because its columns may have different units.

## Step by step

**1. Make each row a grid with three columns:**

```css
.route {
  display: grid;
  grid-template-columns: 56px 1fr 72px;
}
```

The grid takes the pixels first: 56 and 72. Then `1fr` gets everything that is left. When there is only one column in `fr`, its number does not matter: one share out of one is the whole rest.

**2. Add the space between the parts:**

```css
.route {
  gap: 12px;
}
```

The gaps also come off before the middle gets its share. On a 375 px phone the row has 319 px inside: 319 minus 56, 72 and 24 is 167. On a laptop the same line gives 584. You wrote no media query.

**3. See what a long destination does.** "Railway Station East Gate, then General Hospital and Medical Square" has many words, so it wraps in the middle column. The row becomes higher. The sides keep their width, because a column of `56px` does not ask its neighbours.

Each `.route` is a grid of its own, but the columns still line up from row to row. All rows are equally wide and use the same fixed numbers.

## Common mistakes

- **Flex with `width` on the sides.** `width: 56px` in a flex row is only a wish. Flex items may shrink, and when a long destination asks for room, all three give way. In flex the sides need `flex: 0 0 56px` and `flex: 0 0 72px`, and the middle needs `flex: 1`. That is right too, only longer.
- **`fr` for all three.** `7fr 73fr 9fr` gives the right numbers on a laptop. On a phone the sides shrink along with everything else, and "24B" no longer fits its box.
- **`auto` for the sides.** `auto 1fr auto` makes each side as wide as its own text. Bus 7 gets a narrow box and bus 112 a wide one, so the destinations begin at different places.
- **A smallest width for the middle.** `minmax(160px, 1fr)` sounds kind to the reader. At 320 px only 112 px are free, so the row becomes too wide and the time slides over its edge.

## The whole solution

[[code-tabs]]
