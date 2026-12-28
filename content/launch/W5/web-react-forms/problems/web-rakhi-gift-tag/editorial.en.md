## The idea

A text field normally keeps its text to itself. The tag cannot see it. So the component keeps the text in state, and the field and the tag both show that one state. When a key changes the state, both change together.

## Step by step

**1. Remember the text.** At the start nothing is typed, so the state is empty text.

```jsx
const [name, setName] = useState("");
```

**2. Join the field to the state.** This needs two halves:

```jsx
value={name} onChange={(event) => setName(event.target.value)}
```

`value` says what the field shows. `onChange` runs at every key, and `event.target.value` is the text that now stands in the field. With both halves, the field and the state always say the same.

**3. Work out what the tag says.** This follows from the name, so it needs no state of its own.

```jsx
const shown = name.trim() === "" ? "My brother" : name;
```

`trim()` gives a copy without the spaces at both ends. If nothing is left of it, no name was written. The state itself is not changed by this.

**4. Clear.** The button only has to change the state. The field and the tag follow by themselves.

```jsx
onClick={() => setName("")}
```

## Common mistakes

- **`onChange` without `value`.** Typing works, and the tag follows. But Clear only empties the state. The field does not listen to it, and the old name stays there.
- **`onBlur` in place of `onChange`.** The tag then waits until the person leaves the field.
- **Testing only `name === ""`.** Three spaces are not empty text, so the shop prints a tag with nothing on it.
- **`setName(event.target.value.trim())`.** After `Rohan` you press the space bar, and the space is cut off at once. The next word sticks to the first: `RohanBhaiya`. Keep what was typed, and trim only where you ask the question.

## The whole solution

[[code-tabs]]
