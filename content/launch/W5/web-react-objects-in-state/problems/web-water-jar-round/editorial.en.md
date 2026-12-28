## The idea

The round is a list in state. React shows a change when it gets another list, not when the old one is changed. So each button answers one question: what does the whole new list look like? The old list stays as it was. New round needs that, since the first list is `morning` itself.

## Step by step

**1. Add: the old houses, then the new one.**

```jsx
setHouses([...houses, { id, name, jars: 1 }]);
```

Before that, `text.trim()` takes the spaces away, and an empty name ends the function.

**2. Give the new house an id of its own.** The highest id in the list plus 1 is always free:

```jsx
const id = Math.max(0, ...houses.map((house) => house.id)) + 1;
```

The `0` is there for an empty list.

**3. Change: a new list with one new house in it.**

```jsx
setHouses(houses.map((house) => (house.id === id ? { ...house, jars: house.jars + 1 } : house)));
```

Every other house goes into the new list as it is. Only the one with this id is replaced by a copy with one more jar.

**4. Take out: keep all the others.**

```jsx
setHouses(houses.filter((house) => house.id !== id));
```

**5. New round** is `setHouses(morning)`. The line `#load` is counted from `houses`, so it needs no state.

## Common mistakes

- **`houses.push(…)` and then `setHouses(houses)`.** It is the same list, so React sees no change. The house turns up later, at some other click.
- **`house.jars += 1` in a copied list.** The list is new, but the house in it is the old one. The page looks right until New round: the extra jars are now in `morning` too.
- **Taking out by name.** With two houses called Khan, both are gone.
- **`houses.length + 1` as the id.** Skip Iyer and add Rao: Rao gets id 3, but D'Souza has it already. One click then gives a jar to both.

## The whole solution

[[code-tabs]]
