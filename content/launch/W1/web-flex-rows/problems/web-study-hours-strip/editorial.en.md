## The idea

A flex item gets its width in two moves. First it takes its **basis**. Then the row looks at the space that is left and gives it out by **grow**. Only the second move follows your numbers. So if you want widths that follow the hours exactly, the first move must give nothing: a basis of `0`.

## Step by step

**1. The row and the fixed label.**

```css
.day { display: flex; gap: 8px; }
.day-name { flex: 0 0 88px; }
```

Read the three values as grow, shrink, basis: never bigger, never smaller, 88 px.

**2. The blocks share the rest.**

```css
.block { flex: var(--hours) 1 0; }
```

Every block starts from 0. The free space is then all the width except the label and the gaps, and each block takes `--hours` shares of it. On a 320 px phone Monday has 176 px for 6 hours, which gives about 29, 59 and 88 px.

One rule serves every day. The browser adds up the hours of the row itself, so you never write 6 or 5 anywhere.

## Common mistakes

- **Only `flex-grow: var(--hours)`.** The basis stays `auto`, which is the width of the text. The long revision text takes its place first, and only the rest is shared. Two blocks of 2 hours are then not equal.
- **Widths in percent.** `calc(var(--hours) / 6 * 100%)` forgets the label and the gaps, and it knows only days of 6 hours.
- **A `min-width` for the blocks.** It looks kind to small blocks, but on a phone it breaks the shares.
- **Side padding on a block.** A block cannot be narrower than its own padding, so each one starts from the padding and not from 0. Here the padding is on the words inside.

## The whole solution

[[code-tabs]]
