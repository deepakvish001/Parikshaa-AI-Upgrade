## The idea

You already know how to listen for a click. A text field tells you about something else: that its text has changed. Each time it does, read the whole text again and write it on the jersey. There is nothing to add letter by letter.

## Step by step

**1. Listen to the field.** The event is called `input`. It comes after every change of the text: a key, a letter taken away, a paste.

```js
field.addEventListener("input", showName);
```

We give the name of the function, without `()`. The browser calls it later, once for each change.

**2. Read the field inside the function.** `field.value` is the text at the moment you ask. Ask inside `showName`, and the answer is always fresh.

```js
const name = field.value.trim();
```

`trim()` gives the same text without the spaces at its two ends. `"  Asha "` becomes `"Asha"`, but `"M S Rao"` keeps the spaces in the middle. A text of only spaces becomes `""`, so "empty" and "only spaces" are now one case.

**3. Choose what to show.**

```js
backName.textContent = name === "" ? "YOUR NAME" : name;
```

If the name is empty, the jersey gets the words `YOUR NAME`; if not, it gets the name.

## Common mistakes

- **The `change` event.** Its name sounds right, but it waits until the player leaves the field or presses Enter. While they type, the jersey stands still.
- **Reading the value once, at the top.** `const name = field.value` keeps the text of the moment the page opened, which is empty. It does not follow the field.
- **Forgetting the empty field.** The name is taken away, and the back of the jersey is blank instead of saying `YOUR NAME`.
- **No `trim()`.** Press the space bar three times, and the jersey shows a name that nobody can see.

## The whole solution

[[code-tabs]]
