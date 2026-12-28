## The idea

With media queries you ask: how wide is the **screen**, and how many columns do I want? Here you turn it round. You say how narrow a card may be, and the browser counts how many fit in the **list**. One line of CSS does it, and three small words in it each solve one problem.

## Step by step

**1. A column with two limits.** At least 200 px, at most one share of the free space:

```css
.jars {
  grid-template-columns: repeat(3, minmax(200px, 1fr));
}
```

This still has a fixed 3.

**2. Let the browser count.** In place of a number, `repeat()` takes a word:

```css
.jars {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
```

The browser puts in as many columns of 200 px as fit, with the gaps. A list of 632 px has room for 3 × 200 + 2 × 16 = 632, so three. One pixel less, and there are two. Then `1fr` shares out what is left, and the row is full.

**3. Two jars in a wide list.** `auto-fit` has a brother, `auto-fill`. Both count the same number of columns. They differ only when there are fewer cards than columns. In a list of 1080 px there are 5 columns. With `auto-fill` the two new jars get two of them, and three empty ones stay. `auto-fit` closes the empty columns, and the two jars share the whole row at 532 px each. In the long list `#all` you see no difference, because every column has a card in it.

**4. A list narrower than a card.** At a screen of 240 px the list has 192 px. The smallest column is still 200 px, so the card sticks out. The answer is a minimum that can give way:

```css
.jars {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 200px), 1fr));
  gap: 16px;
}
```

`min(100%, 200px)` is the smaller of the two: 200 px in a normal list, the full width in a very narrow one. No media query could know this so well, because a list can stand in a narrow side box on a wide screen.

## Common mistakes

- **`auto-fill` for `auto-fit`.** The long list looks perfect. The short one has a hole on the right.
- **Flex with wrapping and `flex: 1 1 200px`.** Each row shares out its space alone, so a single jar in the last row becomes as wide as the list.
- **No `min()`.** All is well down to a list of 200 px. Below that the page scrolls sideways.
- **One `@media` for each number of columns.** It takes four of them for this page, and all are wrong as soon as the list stands in another place or the 200 px change.

## The whole solution

[[code-tabs]]
