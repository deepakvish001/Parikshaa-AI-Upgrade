## The idea

Today's box is one object with four fields. A click changes one field. React takes what you set as the whole new state, so you must hand over a whole box: the old fields and the changed one. And it must be a new object, because the old one still belongs to someone. Here it is the usual box.

## Step by step

**1. Start with the usual box.**

```jsx
const [box, setBox] = useState(usual);
```

Now `box` and `usual` are the same object. Nothing has been copied yet. That is fine, as long as nobody writes into it.

**2. Write one function for every change.**

```jsx
const change = (part) => setBox({ ...box, ...part });
```

`...box` copies all four fields of today's box. `...part` comes after it, so the changed field wins. Put them the other way round, and the old value would win.

**3. Each button names its part.**

```jsx
onClick={() => change({ rice: "full" })}
```

For the rotis the new number follows from the old one: `change({ rotis: box.rotis + 1 })`. For the pickle it is the opposite: `change({ pickle: !box.pickle })`.

**4. Going back is one line.** `setBox(usual)` works because `usual` was never touched. The slip and the pressed buttons are worked out from `box`, so they follow on their own.

## Common mistakes

- **Setting only the changed field.** After `setBox({ pickle: true })` the box has no rotis and no rice. The slip then says `undefined rotis`.
- **Copying the wrong box.** `{ ...usual, ...part }` looks right for one click. At the second click the first choice is gone.
- **Changing the object and setting it again.** After `box.rotis += 1` it is still the same object. React compares, sees no difference, and draws nothing.
- **Changing first, copying later.** The page moves, but the write went into `usual`. Look at the line of the usual box: it has changed too, and there is no way back.

## The whole solution

[[code-tabs]]
