## The idea

What does the page have to remember? The envelopes with their ticks, and the three filters. That is all. The list on the screen, its count and its total follow from these, so they are worked out at each draw and never kept.

## Step by step

**1. Two states, in the register.** All eight envelopes stay in the first one, whatever is shown:

```jsx
const [all, setAll] = useState(envelopes);
const [filters, setFilters] = useState({ search: "", side: "All", onlyOpen: false });
```

**2. One list from both.** `all.filter(…)` asks the three questions of each envelope. It makes a new list and leaves `all` as it is. So taking a filter off brings the rows back, in their old order.

**3. Count and add up that same list.** `shown.length` and `shown.reduce(…)` cannot disagree with the rows, because they read the same `shown`.

**4. A tick changes one envelope of `all`.** It is found by its `id`:

```jsx
setAll(all.map((envelope) => (envelope.id === id ? { ...envelope, thanked: !envelope.thanked } : envelope)));
```

With the last filter on, the envelope no longer fits at the next draw. The row goes by itself, no code takes it out.

## Common mistakes

- **The filtered list as state.** It can only get shorter. What was thrown out is gone.
- **The place in the list as the name of a row.** The second row on the screen is not the second envelope once a filter is on.
- **The total as state.** You set it in the filters and forget it at the tick.
- **`name.includes(search)` alone.** Turn both sides into small letters first.

## The whole solution

[[code-tabs]]
