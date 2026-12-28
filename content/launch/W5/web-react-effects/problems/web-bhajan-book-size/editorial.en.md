## The idea

State lives as long as its component. When the book is closed, the size and the tick are gone. `localStorage` belongs to the browser and stays. So two things are needed: read from it once, when a new book starts, and write to it whenever a choice changes.

## Step by step

**1. Read before the first draw.** `useState` also takes a function. React calls it for the first draw of a new component and never again:

```jsx
const [size, setSize] = useState(keptSize);
const [night, setNight] = useState(() => localStorage.getItem("book-night") === "true");
```

The first picture is right at once. Nothing jumps from Normal to Large.

**2. Do not trust what you read.** It may be `null`, or a word from an old version. `keptSize` lets only our three sizes through:

```jsx
return sizes.includes(kept) ? kept : "normal";
```

**3. Write after a change.** The storage is outside React, so an effect keeps it in step:

```jsx
useEffect(() => {
  localStorage.setItem("book-size", size);
  localStorage.setItem("book-night", String(night));
}, [size, night]);
```

Both values are in the list, so a change of either is kept. Writing in the two handlers is just as right here.

## Common mistakes

- **Starting with Normal and reading in a second effect.** Effects run from top to bottom. The first one writes `normal` over the kept `large`, and the second then reads `normal`. The new book is always as on the first day.
- **`Boolean(localStorage.getItem("book-night"))`.** The storage holds only text, and the text `"false"` is not empty, so it counts as true. A tick that was taken away comes back. Compare with `"true"`.
- **Taking any word as a size.** With `huge` no button is pressed, and the song has a class that no style knows.
- **Keeping only one of the two.** The size is right and the page is bright again.

## The whole solution

[[code-tabs]]
