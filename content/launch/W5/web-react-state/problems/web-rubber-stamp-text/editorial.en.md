## The idea

The words live in one place, the state. The field shows them and the stamp shows them. A field whose `value` comes from state is called a **controlled field**: a key only asks for a change, and our code decides what gets in.

## Step by step

**1. One state for the words.**

```jsx
const [words, setWords] = useState("");
```

**2. Give the field its value from there.**

```jsx
<input value={words} onChange={handleChange} />
```

You need both. With `value` alone nobody could type, because React keeps putting the old words back.

**3. Clean the words before you keep them.** `event.target.value` is the text with the new key in it:

```jsx
function handleChange(event) {
  setWords(keepAllowed(event.target.value));
}
```

If you type `@`, the cleaned text is the same as before. So the state stays the same, and React puts the old words back into the field. The thirteenth letter stays out in the same way.

**4. The stamp follows.** Capitals are only a way to show the words, so make them where you draw: `words.toUpperCase()`. An empty text gives `YOUR TEXT`.

**5. Clear** is `setWords("")`. The field and the stamp both read `words`, so both change.

## Common mistakes

- **Only the stamp is cleaned.** The stamp looks right, but `@` still stands in the field.
- **The field has no `value`.** It keeps its own text, so Clear resets the stamp and leaves the field full.
- **Capitals in the state.** Then the field turns small letters into capitals too. Keep what was typed, and change it only for the stamp.
- **A second state for the stamp.** Now every handler must think of `YOUR TEXT`. Here Clear did, but emptying the field with Backspace left a blank stamp.

## The whole solution

[[code-tabs]]
