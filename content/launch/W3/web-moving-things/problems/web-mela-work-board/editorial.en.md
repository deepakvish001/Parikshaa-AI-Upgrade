## The idea

Three facts decide everything on the page: the **full order** of each day, the chosen person, and the moves made so far. Keep them apart. The filter never touches the order, it only decides what is drawn. Then a move, a count and an undo each become a few lines.

## Step by step

**1. The full order, always.** `order` is one array of cards for each day, with the unseen cards in it. The filter comes in while drawing:

```js
const shown = order[at].filter(seen);
box.querySelector(".cards").replaceChildren(...shown.map(makeCard));
box.querySelector(".count").textContent = `${shown.length} of ${order[at].length}`;
```

**2. Find the seen neighbour in the full order.** For `Down` we look below the card, and skip whatever is not seen:

```js
order[day].findIndex((other, i) => i > at && seen(other))
```

The answer is an index in the real list, not a place on the screen. For `Up`, `findLastIndex` does the same upwards.

**3. First take out, then put in.** Without the card, that same index is right in both cases. Going up, the neighbour has not moved, so the card lands before it. Going down, the neighbour has slipped up by one, so the card lands after it.

```js
past.push({ order, card, move });
order = order.map((cards) => cards.filter((other) => other !== card));
order[day].splice(index, 0, card);
```

**4. History for almost nothing.** Look at the second line: `map` and `filter` make **new** arrays. The old `order` is never changed again, so `past` can simply hold it. To undo, take the last one back:

```js
order = last.order;
draw();
buttonOf(last.card, last.move)?.focus();
```

There is no place to work out and no rule to ask. That order was on the board before, so it is allowed. The filter is not in the history, so it may change as often as it likes in between.

**5. Say no in one place.** `target` returns either a place or a reason. `press` stops at a reason **before** it writes to `past`, so a refused move never costs an empty undo. The page is not drawn again either, and the focus stays where it is.

**6. The focus.** The card and the name of the move are enough to find the button again after drawing. If the filter hides the card, `buttonOf` gives `null`, `?.` does nothing, and the focus stays on `Undo`.

## Common mistakes

- **Using the place on the screen.** Second of two seen cards may be fourth of five. It works until somebody filters.
- **Undo by the opposite move.** `Down` after `Up` passes the cards that are seen *now*, and `Later` after `Earlier` lands at the end of the day.
- **Changing the arrays that the history holds.** If a move does `splice` on the old array, every kept order changes with it.
- **Counting the room on the screen.** With a filter on, a full day looks half empty.

## The whole solution

[[code-tabs]]
