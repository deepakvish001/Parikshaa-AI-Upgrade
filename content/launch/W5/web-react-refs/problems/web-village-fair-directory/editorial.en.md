## The idea

Which stall is the first of its kind? That follows from the list, so ask the list. Which row belongs to it? That is an element of the page, so it needs a ref. There are up to 19 rows and they come and go, so one ref holds them all, each under its stall's `id`.

## Step by step

**1. A `Map` inside a ref.** A hook cannot be called once for each row, but a function can be given as `ref`. React calls it with the `li` when the row appears:

```jsx
function keepRow(id, row) {
  rows.current.set(id, row);
  return () => rows.current.delete(id);
}
```

The function it gives back is the clean-up. React calls it when the row leaves, so the `Map` holds exactly the rows that are on the page.

**2. Ask the list that is drawn.** `listed` is already filtered and turned. `listed.find(…)` gives the right stall in every case, and `listed.some(…)` says whether the button is disabled.

**3. Scroll the box, not the page.**

```jsx
box.current.scrollTop = row.offsetTop;
row.focus({ preventScroll: true });
```

`offsetTop` is the distance from the top of the box, because the box has `position: relative`. Too large a number does no harm: the browser stops at the end. `preventScroll` keeps `focus()` from scrolling once more by its own rules.

**4. All of it in the click.** The list is on the page already, so nothing has to wait for a draw.

## Common mistakes

- **Rows kept by place, or only the first row of each kind.** After a turn the place belongs to another stall. The `id` never does.
- **`row.scrollIntoView()`.** It scrolls every box around the row, and the page is one of them.
- **The wanted kind in state, and an effect.** Pressing Games twice sets the same value. Nothing is drawn, the effect does not run.
- **No clean-up.** Rows that have left the page stay in memory, and one day you scroll to one of them.

As long as the box holds nothing but rows, the `children` of its list with the stall's place in `listed` also works. The `Map` still works when a heading comes between the rows.

## The whole solution

[[code-tabs]]
