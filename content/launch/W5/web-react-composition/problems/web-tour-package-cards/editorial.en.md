## The idea

`PackageGroup` and `Package` are two halves of one thing. The page writes them like plain tags and never says how they talk to each other. The group speaks through a context, and each package listens, at any depth.

## Step by step

**1. The group shares what its packages need.**

```jsx
<GroupContext value={{ name: id, value, onChange }}>{children}</GroupContext>
```

It keeps nothing. `value` and `onChange` belong to the page and pass through. `name` comes from `useId`, which makes a text that no other place on the page has.

**2. A package compares.**

```jsx
const group = useContext(GroupContext);
const chosen = group.value === value;
```

`useContext` finds the nearest group above. A room never hears the trips, though both groups use the same `GroupContext`.

**3. Let the browser do the keys.** Radios with the same `name` are one group for the browser. Arrow keys, the jump over a disabled one and the one Tab stop come free. The `label` around the card makes every part of it clickable.

**4. Name and hint.** All text in a `label` would become the name, the price too. `aria-labelledby` picks the title, and `aria-describedby` ties the hint, which is read after the name.

**5. When the page says no.** `checked={chosen}` comes from the page. If the page keeps its value, React puts the old radio back.

## Common mistakes

- **`cloneElement` on `children`.** The third child of Trip is a `div`. The packages inside it get nothing.
- **`name="package"` everywhere.** The browser then allows one checked radio for the whole page, and the trip loses its mark.
- **`useState(value)` in the group.** It takes the first value only. Start again changes the page, and the cards stay as they were.
- **A `div` with `onClick`.** It looks finished until someone presses Tab.

## The whole solution

[[code-tabs]]
