## The idea

When something happens, React calls your handler and hands it one thing: the event object. It tells what happened and where. `event.target` is the field itself, and `event.target.value` is the text in it now. In React, `onChange` on a text field runs after every key, not only when the person leaves the field.

## Step by step

**1. Show what the page has.** The message lives in the page and comes down as `text`:

```jsx
<textarea id="message" rows="3" value={text} />
```

Now the field and the slip show the same text. But nobody can type yet, because the page never hears of a key.

**2. Tell the page about each change.**

```jsx
onChange={(event) => onText(event.target.value)}
```

The way is a circle. A key comes, `onText` takes the new text up, the page keeps it, and it comes back down as `text`.

**3. The same for the list.** A `select` works alike:

```jsx
<select id="place" value={place} onChange={(event) => onPlace(event.target.value)}>
```

`Lost child` needs no extra line. It changes what the page has, and both fields follow.

## Common mistakes

- **`onChange={onText}`.** The page gets the whole event object in place of the text, and the slip says `[object Object]`.
- **`onKeyDown` in place of `onChange`.** It runs before the letter is in the field, so the slip is one key behind.
- **No `value`.** Typing works, but after `Lost child` the slip is full and the field is still empty.
- **`trim()` at each key.** The space at the end is cut before the next word comes, and `Red bag` turns into `Redbag`.

## The whole solution

[[code-tabs]]
