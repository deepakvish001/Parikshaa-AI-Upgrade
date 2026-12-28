## The idea

Four complaints, four small causes. Three of them are one question in disguise: **which drawing of the page does this value come from?** Each drawing makes its own `boards`, its own `question`, its own functions. Whatever lives longer than one drawing keeps old ones.

## Step by step

**1. The note that moves.** `key={place}` says "the first row is the first row". Take the first board away and React keeps that row, with its note, and writes another pair on it. Use the board's own name:

```tsx
<BoardRow key={board.id} … />
```

**2. The keys.** The effect has an empty list, so its listener belongs to the first drawing for ever. It knows the first `chosen` and the first `boards`. Two repairs, and both are needed: count from the newest points, and make a new listener for a new board.

```tsx
setBoards((now) => now.map(…));
}, [chosen]);
```

**3. The order.** `sort` changes the array it is called on, and that array is the state. Sort a copy: `[...boards].sort(…)`. The entered order is then never lost.

**4. The endless question.** `{ day }` is a new object in each drawing, so the effect sees a change each time: ask, answer, draw, ask. Depend on the plain text `day` and build the object inside.

## Common mistakes

- **Dropping the empty list and the cleanup.** Every drawing adds one more listener, and one press gives many points.
- **Only the newest points, not the newest board.** The keys count well, for the wrong pair.
- **Saving the sorted list.** Most points first looks right, but As entered has nothing to go back to.
- **Losing `wanted` in the repair.** Go from Saturday to Sunday quickly, and Saturday's slower answer comes last and wins.

## In the interview

Spend the first five minutes making each complaint happen, and say aloud what you see. Then repair one at a time, the smallest change first: key, copy, day, and the keys last. Leave renaming and tidying for the end. The interviewer looks for the cause in one sentence before the code, and for a try of the old, working things after each repair.

## The whole solution

[[code-tabs]]
