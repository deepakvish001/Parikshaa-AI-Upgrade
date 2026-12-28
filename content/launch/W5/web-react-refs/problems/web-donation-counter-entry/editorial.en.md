## The idea

State says what a field shows. It cannot say where the cursor is. The focus belongs to the browser, and you move it by calling `focus()` on the element. So the component needs a way to reach its own two fields. That is a ref.

## Step by step

**1. A ref for each field.** `useRef(null)` makes a small box with one place in it, `current`. When the page is drawn, React puts the field in there:

```jsx
const nameField = useRef(null);
// …
<input ref={nameField} value={name} … />
```

**2. After a good entry, go to the name.** The handler knows best when this happened, so the line stands there and not in an effect:

```jsx
setName("");
setAmount("");
nameField.current.focus();
```

A click on Add and Enter in a field both send the form, so one line serves both.

**3. After a wrong amount, go there and select.** `focus()` puts the cursor in the field, `select()` marks the text. The first digit then replaces `25o`, nobody has to delete it.

**4. Correct the last entry** sets both fields and moves to the amount in the same way.

## Common mistakes

- **`autoFocus` on the name.** It works once, when the field appears. The field stays in the page after that, so nothing happens after the second gift.
- **`document.querySelector("input")`.** It finds the first field of the whole page. Here that is the search, and the next name filters the book.
- **An effect that watches the message.** Two wrong tries have the same message. Nothing changed, so the effect does not run, and the focus stays on Add.
- **Reading `nameField.current` while drawing.** At the first draw there is no field yet, it is `null`. Use it in handlers and effects.

## The whole solution

[[code-tabs]]
