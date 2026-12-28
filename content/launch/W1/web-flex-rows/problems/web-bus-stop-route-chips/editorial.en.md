## The idea

A list puts its items below each other, because every `li` is a block and a block takes a line for itself. You do not change the items. You tell their **parent** to place its children in another way.

## Step by step

**1. Speak to the parent.** The row is a matter between the numbers, so the rule goes on the box that holds them all:

```css
.routes {
  display: flex;
}
```

`display: flex` makes the direct children stand in a row, from left to right. No child needs a rule of its own. A stop with one number works too, because nothing here counts them.

**2. Ask for space between them.** Now they touch. One more line on the same parent:

```css
.routes {
  gap: 12px;
}
```

`gap` makes space **between** two neighbours and nowhere else. Three numbers have two spaces, two numbers have one, and a single number has none. So the outer edges stay clean by themselves.

## Common mistakes

- **`display: flex` on `.route`.** Then each number becomes a parent of its own text, and the list itself stays a column. Always ask: whose children should move?
- **A margin on every number.** `margin-right: 12px` looks right between them, but the last number has it too. See how the dark board becomes too long at its end. With `margin: 0 6px` both ends get space.
- **`gap` without `display: flex`.** In a normal list `gap` has nothing to work on, so nothing happens.

## Remember

The parent places its children. `display: flex` gives the row, `gap` gives the space inside it.

## The whole solution

[[code-tabs]]
