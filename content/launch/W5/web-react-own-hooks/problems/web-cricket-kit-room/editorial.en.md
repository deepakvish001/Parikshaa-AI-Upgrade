## The idea

React keeps the states of your hooks in a list and hands them out by the order of the calls: first call, first state. This works as long as a component makes the same calls in the same order each time it is drawn. That is the whole rule: call hooks at the top level of a component or of another hook, never in a loop, in a condition or after an early `return`.

`useCount` calls `useState`, so the same rule holds for it. That is why its name starts with `use`: whoever reads `useCount` inside a `map` can see that something is wrong.

## Step by step

**1. Find what changes the number of calls.** A new box makes the loop one round longer, so React meets a call it has no state for, and stops with an error. A closed room returns before `useCount(30)`, so calls are missing. Sorting keeps their number, but the third state now goes to another item.

**2. Move the count of the players up**, above `if (!open)`. It is now called in every draw, so the number stays while the room is closed.

**3. Give each row a component of its own.**

```jsx
function KitRow({ item }) {
  const { count, more, less } = useCount(item.pieces);
```

A component may stand in a list as often as you like. Each one makes exactly one call, and React keeps its state with the row.

**4. Give the row a key of the item**, `key={item.id}`. Now React finds the row again after sorting. When the room closes, the rows leave the page and their state goes with them. So each item starts at 0 the next time.

## Common mistakes

- **Only one of the two is repaired.** With the rows done, **Close the room** still leaves a blank page. With only the players done, a new box does.
- **`key={i}`.** No error any more, but the first row stays the first row, and the gloves get the number of the bats.
- **Call the hook for all items that can ever come.** The order is fixed, so nothing breaks today. But the counts now live in the room, so after closing the old numbers are back. It breaks again when the list comes from a server.

## The whole solution

[[code-tabs]]
