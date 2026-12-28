## The idea

A form has one event for "I am done": `submit`. It comes from a click on the submit button and from Enter in a field, so one handler serves both. But the browser also does its own work after that event. It sends the form and loads the page. `event.preventDefault()` stops this work, and our code does the rest.

The two names tell the two sides apart. `onAdd` is the prop, what the page wants to hear. `handleAdd` is our function, what the form does first.

## Step by step

**1. Stop the browser first.**

```jsx
function handleAdd(event) {
  event.preventDefault();
```

**2. Read and clean the fields.** `event.currentTarget` is the form, and `elements` holds its fields by name.

```jsx
const { title, house } = form.elements;
const entry = { title: title.value.trim(), house: house.value.trim() };
if (!entry.title || !entry.house) return;
```

**3. Hand the entry up, then get ready again.**

```jsx
onAdd(entry);
form.reset();
title.focus();
```

**4. Give the handler to the form:** `<form onSubmit={handleAdd}>`. There are no brackets after the name, as the form calls it later.

## Common mistakes

- **Stopping the browser too late.** If the `return` for an empty field comes first, that one case still loads the page, and the whole list is gone.
- **`onClick` on the button alone.** The mouse works, but Enter does nothing.
- **No `trim()`.** Three spaces are not an empty text, so they become an entry.
- **The caret left behind.** After Enter it is still in House number, and the next name is typed there.

## The whole solution

[[code-tabs]]
