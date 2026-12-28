## The idea

A class says **what** an element is. Here the looks depend on **where** it stands among its sisters, and that changes every day. So let the browser count. It counts again whenever a row is added.

## Step by step

**1. Every third row.** In `3n` the browser puts 0, 1, 2, 3 and so on in place of `n`. That gives 3, 6, 9 and so on (there is no row 0):

```css
.ledger tbody tr:nth-child(3n) {
  background-color: rgb(207, 230, 243);
}
```

Counting starts again in each parent, so both sheets have their own row 3.

**2. The newest row.** `tr:last-child` moves to the new row by itself. The old row stops matching in the same moment.

**3. The day.** Read `td:first-child` slowly: "a `td` that is the first child of its parent". The parent is the row, so there is one in each row. The head cells are `th`, so they do not match.

**4. The money due.** In a plain card the children are `h3`, `p`, `p`, `p`. In a card with a tag they are `h3`, `span`, `p`, `p`, `p`. The second `p` is child 3 in one card and child 4 in the other. Only counting by tag gives the same answer:

```css
.member p:nth-of-type(2) {
  color: rgb(168, 50, 30);
  font-weight: 700;
}
```

## Common mistakes

- **`p:nth-child(2)` for "the second `p`".** It means "child number 2, if that is a `p`". In a plain card it hits the first `p`; in a card with a tag it hits nothing.
- **`tr:nth-child(8)` for the last row.** Right today, wrong tomorrow.
- **`tr:first-child td` for the day.** That is every cell of the first row. What you put before the colon is what gets chosen.
- **`tr > :first-child` with no tag.** It takes the first `th` of the head as well, and gives it dark text on dark blue.

## The whole solution

[[code-tabs]]
