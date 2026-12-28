## The idea

The page shows many things: a month, marks, disabled days, a price. Only two of them are state: the **current day** and the **stay**. All the rest is worked out while drawing. What is not stored cannot disagree after `Escape` or a month turn.

## Step by step

**1. One function knows what a stay is.**

```tsx
for (let day = arrival; day < departure; day = addDays(day, 1)) nights.push(day);
```

The `<` is the whole rule: the departure day is not a night. The count, the price and the test for booked nights all use this list.

**2. An open arrival changes the question.** `from` is an arrival that still waits for its departure, else `null`.

```tsx
const canChoose = (day: Day) => (from !== null && day > from ? nightsOf(from, day).every(isFree) : isFree(day));
```

For a departure, all nights before it must be free. For an arrival, its own night must be. So a booked day can be disabled now and possible one choice later. `aria-disabled` and `choose` ask the same function.

**3. The preview is not state.** While `from` is set, the stay ends at the current day if that day can be chosen. After that, it ends at the real departure.

```tsx
const end = from === null ? stay?.departure : current > from && canChoose(current) ? current : null;
```

**4. The month is not state either.** `weeksOf(current)` draws the month of the current day, so an arrow over the edge turns the grid by itself.

**5. Draw, then focus.** The day of the next month is not in the page yet. `flushSync` makes React draw at once, and then `focus()` finds it. The month buttons only set the current day, so they keep the focus.

## Common mistakes

- **The departure day must be free too.** Then nobody can leave on the day another guest arrives, and a free night stays empty.
- **Only the ends are tested.** A guest chooses 14 to 19 April and sleeps in a booked room on the 16th.
- **The preview has its own state.** A month button changes the current day but not the preview, and the marks are wrong.
- **Focus before drawing.** Inside a month it works. At the edge the focus stays on an old cell that now shows another day.

## The whole solution

[[code-tabs]]
