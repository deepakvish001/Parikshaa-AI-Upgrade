## The idea

A row needs two kinds of name. One is for React: a `key` that says which person this is, even when the rows above are gone. The other is for the browser: an `id` that ties a label to its field, and no other field on the page may have it. The number the person reads, `Person 2`, is neither of them. It is only a place, and places change.

## Step by step

**1. A list of people in state.** Each has a key that is never used again.

```jsx
const [people, setPeople] = useState([{ key: 1, name: "", age: "", added: false }]);
const nextKey = useRef(2);
```

**2. Ids from `useId`.** Each `Person` on the page gets an id of its own, in both groups. Add an ending for each field.

```jsx
const id = useId();
```

```jsx
<label htmlFor={`${id}-name`}>Name</label>
```

`useId` is for ids in the page. It is not for keys.

**3. Add and remove by key.**

```jsx
setPeople([...people, { key: nextKey.current++, name: "", age: "", added: true }]);
```

```jsx
setPeople(people.filter((person) => person.key !== key));
```

The number comes from the place, `number={i + 1}`, so it closes up by itself.

**4. Focus on the new row.** `autoFocus` acts once, when the field comes onto the page. It is given `person.added`, so the first rows do not take the focus when the page opens. After Remove the button is gone, so `addButton.current.focus()` puts the focus on one that stays.

## Common mistakes

- **Ids from the number.** `person-1-name` looks unique, but the component stands on the page twice. The label in the bus group then opens the field in the train group.
- **The place as the key.** With fields that keep their own text, Remove takes out the last field. Chitra is gone and Bittu is still there.
- **The key from the length.** Remove one of three and add one: two rows now have key 3, and typing in one writes in both.
- **`autoFocus` on every row.** The page opens and jumps into the last group.

## The whole solution

[[code-tabs]]
