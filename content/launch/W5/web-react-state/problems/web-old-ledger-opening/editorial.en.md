## The idea

A component runs again at every key, because the typed text is state. All its lines run again too. So slow work in the body is done again and again. `useState` can take a function in place of a value. React calls that function once, when the component starts, and keeps the answer.

## Step by step

**1. Hand over a function, not its answer.**

```jsx
const [opening] = useState(() => readLedger(book));
```

The arrow says: call this when you need it. React needs it only for the first value. We take no set function here, because the old balance never changes.

**2. Keep apart what changes.**

```jsx
const [added, setAdded] = useState(0);
```

The balance is `opening + added`. It follows from two states, so it needs no state of its own.

**3. Rub out is now one small step.**

```jsx
<button type="button" onClick={() => setAdded(0)}>Rub out</button>
```

The old balance is still in `opening`. Nobody has to go to the cupboard.

## Common mistakes

- **`useState(readLedger(book))`.** The balance looks right, because React keeps only the first value. But the call stands in the body, so it is made at each key and its answer is thrown away.
- **Only one state for the whole balance.** The old balance is lost after the first Add. Then Rub out has to read the book again.
- **0 as a sign for "not read yet".** With `if (opening === 0)` the tea stall is read again and again, as its old balance really is 0. React stops this with an error and the desk is gone.

## The whole solution

[[code-tabs]]
