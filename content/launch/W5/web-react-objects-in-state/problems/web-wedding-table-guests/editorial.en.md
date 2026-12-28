## The idea

`plan.js` puts the guests inside the tables. That is easy to read, but hard to change: each move has to take a guest out of one list and put them into another. So we keep the guests in one flat list, and each guest says at which table they sit. A guest with one `table` cannot be in two places.

## Step by step

**1. Make the plan flat, once, outside the component.**

```jsx
const firstGuests = [...firstTables, { ...noTable, guests: waiting }].flatMap((place) =>
  place.guests.map((guest) => ({ ...guest, table: place.id })),
);
```

No table yet is a place like the others. It only has no seats to count.

**2. Three states:** the tables, the guests, and the id of the chosen guest. Who sits where is worked out:

```jsx
const at = (placeId) => guests.filter((guest) => guest.table === placeId);
```

**3. A move is one new list.** The guest leaves their old place in it and comes back at the end with another `table`:

```jsx
const others = guests.filter((guest) => guest.id !== chosenId);
setGuests([...others, { ...chosen, table: placeId }]);
```

As `at` keeps the order of the list, the guest sits behind the others.

**4. Closing a table** is the same for several guests. Those who sat there go to the end with `table: noTable.id`, and the table is filtered out.

**5. First plan** sets the first values again. They were never changed, so they are still right.

## Common mistakes

- **Two steps on nested tables.** One `setTables` takes the guest out, the next puts them in. Both start from the same old tables, so the second wins, and the guest sits at both.
- **`splice` and `push`.** They write into the lists of `plan.js`. First plan then brings back the changed plan.
- **Changing `table` with `map` only.** The guest keeps the old place in the list and may sit in front of the others.
- **Only the table is removed.** Its guests still name a table that is gone, so no list shows them.

## The whole solution

[[code-tabs]]
