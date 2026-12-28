## The idea

Three parts of the page need the same numbers: the fields, the order of the rows and the line with the price. So the numbers belong to the component above all three, `Stall`. Each row gets its number from there and tells the stall when it changes. The row itself remembers nothing.

## Step by step

**1. One state, in the parent.**

```tsx
const [plates, setPlates] = useState<Record<string, number>>({});
```

It holds plates by the dish's id. A dish that is missing has none, so the empty order is just `{}`, and that is all Clear the order has to set.

**2. The row is given a value and a way to change it.**

```tsx
<DishRow key={dish.id} dish={dish} plates={platesOf(dish.id)}
  onPlates={(n) => setPlates({ ...plates, [dish.id]: n })} />
```

The row shows `plates` and calls `onPlates` with a clean number. `replace(/\D/g, "")` takes out all that is not a digit.

**3. Work out the order of the rows, do not keep it.** Two filters over `menu` give both groups, each in the menu's order:

```tsx
{[...wanted, ...others].map((dish) => …)}
```

**4. The key says who a row is.** After the first digit the row jumps up. With `key={dish.id}` React moves the row that is there, together with its field and the focus. With the place as the key, React thinks that row 3 is still row 3. It stays where it is and only gets another dish's name, and your second digit goes to that dish.

## Common mistakes

- **`key={i}`.** Fine for one digit, wrong at the second.
- **A copy of the number inside the row.** Clear the order changes the parent's state, but `useState` in the row used the first value only, so the field stays full.
- **Keeping the sorted list as state.** A dish that goes back to none lands behind the others, not at its place in the menu.
- **`Number("4a")`.** It is `NaN`, which is neither above 0 nor 0. The dish is in no group, and its row disappears.

## The whole solution

[[code-tabs]]
